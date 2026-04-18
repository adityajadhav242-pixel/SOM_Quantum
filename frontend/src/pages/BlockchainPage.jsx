import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link2, Search, Truck, Factory, Store, ShieldCheck, AlertTriangle, QrCode, Keyboard, UserCircle, CheckCircle, Clock, Info, Check, Shield, Camera, Upload, X, RefreshCw, Activity, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Html5Qrcode } from 'html5-qrcode';

const BlockchainPage = () => {
  const { trackMedicine, t } = useAppContext();
  const [batchId, setBatchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [debug, setDebug] = useState(null);
  const [showDebug, setShowDebug] = useState(false);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const html5QrCodeRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleTrack = async (inputId) => {
    const rawId = inputId || batchId;
    if (!rawId) return;

    // Robust extraction: Extract BTH-XXXX from potential URLs or full QR strings
    const batchIdPattern = /\bBTH[-\s]?\d{3,6}\b/i;
    const targetId = (rawId.match(batchIdPattern)?.[0] || rawId).toUpperCase();

    setLoading(true);
    setResult(null);
    setError('');
    const url = `${window.location.protocol}//${window.location.hostname}:${window.location.port}/api/medicine/track/${targetId.toUpperCase()}`;
    // Call track API via context helper
    const res = await trackMedicine(targetId.toUpperCase());

    setDebug({ requested: url, batch: targetId.toUpperCase(), response: res });
    
    if (res.success) {
      setResult(res.data);
      setBatchId(targetId.toUpperCase());
    } else {
      setError(res.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    let mounted = true;
    const handleInit = async () => {
      if (isCameraActive) {
        let element = null;
        for (let i = 0; i < 20; i++) {
          element = document.getElementById("track-reader");
          if (element) break;
          await new Promise(r => setTimeout(r, 100));
          if (!mounted) return;
        }

        if (!element) {
          setError("Camera could not be initialized.");
          setIsCameraActive(false);
          return;
        }

        try {
          const html5QrCode = new Html5Qrcode("track-reader");
          html5QrCodeRef.current = html5QrCode;
          
          const qrboxSize = (viewfinderWidth, viewfinderHeight) => {
            const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
            const size = Math.floor(minEdge * 0.7);
            return { width: size, height: size };
          };

          await html5QrCode.start(
            { facingMode: "environment" }, 
            { 
              fps: 30, 
              qrbox: qrboxSize,
              aspectRatio: 1.777778,
              showTorchButtonIfSupported: true,
              useBarCodeDetectorIfSupported: true
            },
            onScanSuccess
          );
        } catch (err) {
          setError(`Scanner Error: ${err.message}`);
          setIsCameraActive(false);
        }
      }
    };
    handleInit();
    return () => { mounted = false; };
  }, [isCameraActive]);

  const startCamera = async () => {
    // Stop any existing instance first
    if (html5QrCodeRef.current) {
      try {
        if (html5QrCodeRef.current.isScanning) {
          await html5QrCodeRef.current.stop();
        }
      } catch (e) {}
    }
    setResult(null);
    setError('');
    setIsCameraActive(true);
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current) {
      try {
        if (html5QrCodeRef.current.isScanning) {
          await html5QrCodeRef.current.stop();
        }
        // Always try to clear to release resources
        await html5QrCodeRef.current.clear();
      } catch (err) {
        console.warn("Camera stop/clear error:", err);
      }
    }
    setIsCameraActive(false);
  };

  const onScanSuccess = (decodedText) => {
    stopCamera();
    if (decodedText) {
      handleTrack(decodedText);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setError('');
    
    const html5QrCode = new Html5Qrcode("track-reader");
    html5QrCode.scanFile(file, true)
      .then(decodedText => {
        handleTrack(decodedText);
      })
      .catch(err => {
        setError("Could not find a valid QR code in this image.");
        setLoading(false);
      });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-blue-100 dark:border-blue-800">
          <Shield className="w-4 h-4" />
          Blockchain Tracking System
        </div>
        <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
          Track Your Medicine
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Verify the journey of your medicine from production to pharmacy using our immutable ledger.
        </p>
      </div>

      {/* Input Methods Area */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button 
            onClick={startCamera}
            className="flex items-center justify-center gap-3 p-6 bg-blue-600 text-white rounded-[2rem] font-black transition-all hover:scale-[1.02] shadow-xl shadow-blue-500/20"
          >
            <Camera className="w-6 h-6" />
            Scan QR Code
          </button>
          <button 
            onClick={() => fileInputRef.current.click()}
            className="flex items-center justify-center gap-3 p-6 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-[2rem] font-black border-2 border-slate-100 dark:border-slate-700 hover:border-blue-500 transition-all shadow-lg"
          >
            <Upload className="w-6 h-6" />
            Upload QR Image
          </button>
          <div className="relative md:col-span-1">
            <input
              type="text"
              value={batchId}
              onChange={(e) => setBatchId(e.target.value.toUpperCase())}
              placeholder="Or enter Batch ID..."
              onKeyDown={(e) => { if (e.key === 'Enter') handleTrack(); }}
              className="w-full h-full px-6 py-5 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] text-lg font-bold focus:border-blue-500 outline-none dark:text-white shadow-lg"
            />
            <button 
              onClick={() => handleTrack()}
              disabled={!batchId}
              className={`absolute right-3 top-2 bottom-2 px-4 rounded-2xl ${batchId ? 'bg-slate-900 dark:bg-blue-600 text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hidden inputs & Scanner UI */}
        <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
        
        <AnimatePresence>
          <motion.div 
            initial={false}
            animate={{ 
              opacity: isCameraActive ? 1 : 0, 
              height: isCameraActive ? 'auto' : 0,
              marginBottom: isCameraActive ? 32 : 0
            }}
            className="overflow-hidden"
          >
            <div className="relative bg-black rounded-[2.5rem] overflow-hidden border-4 border-slate-100 dark:border-slate-800">
              <div id="track-reader" className="w-full h-96"></div>
              {isCameraActive && (
                <>
                  <button 
                    onClick={stopCamera}
                    className="absolute top-6 right-6 p-3 bg-red-600 text-white rounded-full z-30 shadow-lg hover:bg-red-700 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-64 h-64 border-2 border-blue-500/50 rounded-3xl animate-pulse">
                      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-scan"></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {loading && (
          <div className="flex flex-col items-center justify-center py-10">
            <Activity className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="font-black text-slate-400 uppercase tracking-widest text-sm">Fetching Blockchain Data...</p>
          </div>
        )}

        {error && (
          <div className="p-6 bg-red-50 text-red-600 rounded-3xl border border-red-100 flex items-center gap-4">
            <AlertTriangle className="w-8 h-8" />
            <p className="font-bold">{error}</p>
          </div>
        )}
        <div className="mt-4 flex items-center justify-between">
          <div />
          <button onClick={() => setShowDebug(d => !d)} className="text-xs text-slate-500 hover:text-slate-700">{showDebug ? 'Hide Debug' : 'Show Debug'}</button>
        </div>
        {showDebug && debug && (
          <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-sm text-slate-600">
            <div><strong>Debug</strong></div>
            <div className="text-xs mt-2">Requested: <code>{debug.requested}</code></div>
            <div className="text-xs">Batch: {debug.batch}</div>
            <div className="text-xs mt-2">Response: <pre className="whitespace-pre-wrap text-xs">{JSON.stringify(debug.response, null, 2)}</pre></div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Medicine Summary Card */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 sticky top-24">
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                    <QrCode className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auth Score</p>
                    <p className="text-3xl font-black text-blue-600">{result.trustScore}%</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black dark:text-white mb-1">{result.medicine.name}</h2>
                    <p className="text-slate-500 font-bold tracking-tight">BATCH: {result.medicine.batchId}</p>
                  </div>

                  <div className="pt-6 border-t border-slate-50 dark:border-slate-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500 font-medium">Manufacturer</span>
                      <span className="text-sm font-bold dark:text-white">{result.medicine.manufacturer}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500 font-medium">Expiry</span>
                      <span className="text-sm font-bold text-red-600">{new Date(result.medicine.expiry).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500 font-medium">Status</span>
                      <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 rounded-full text-[10px] font-black uppercase border border-green-100">Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Section */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-2xl font-black dark:text-white mb-12 flex items-center gap-4">
                  <Clock className="w-8 h-8 text-blue-600" />
                  Immutable Supply Chain Ledger
                </h3>

                <div className="relative pl-8 space-y-16">
                  {/* Vertical Line */}
                  <div className="absolute left-[39px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-600 via-indigo-400 to-slate-200 dark:via-indigo-900 dark:to-slate-800"></div>

                  {result.history.map((step, idx) => {
                    const icons = { manufacturer: Factory, distributor: Truck, pharmacy: Store };
                    const Icon = icons[step.stage] || ShieldCheck;
                    
                    return (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx} 
                        className="relative flex flex-col md:flex-row gap-8 items-start md:items-center"
                      >
                        {/* Circle Icon */}
                        <div className="absolute -left-[45px] w-14 h-14 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-50 dark:border-slate-800 flex items-center justify-center z-10 shadow-lg">
                          <Icon className={`w-6 h-6 ${idx === result.history.length - 1 ? 'text-blue-600' : 'text-slate-400'}`} />
                        </div>

                        <div className={`flex-1 p-6 rounded-[2rem] border transition-all ${idx === result.history.length - 1 ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-200' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800'}`}>
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{step.stage}</p>
                              <h4 className="text-lg font-bold dark:text-white">{idx === 0 ? 'Batch Initialized' : `Verified at ${step.stage}`}</h4>
                              <p className="text-sm text-slate-500 font-medium">Node ID: {step.updatedBy.substring(0, 15)}...</p>
                            </div>
                            <div className="text-left md:text-right">
                              <p className="text-xs font-bold dark:text-slate-300">{new Date(step.timestamp).toLocaleDateString()}</p>
                              <p className="text-[10px] text-slate-500">{new Date(step.timestamp).toLocaleTimeString()}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-12 p-8 bg-slate-900 text-white rounded-[2rem] shadow-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <ShieldCheck size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <ShieldCheck className="text-green-400 w-8 h-8" />
                      <h4 className="text-xl font-black">Blockchain Integrity Verified</h4>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed italic">
                      "This tracking data is anchored to the SOM private ledger. Every stage update is cryptographically signed by verified actors (Manufacturers, Distributors, or Pharmacies). Any alteration to the batch history would be immediately detected by our AI trust score system."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 opacity-20 grayscale blur-[2px]">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 h-64 shadow-xl"></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlockchainPage;
