import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, CheckCircle, AlertTriangle, ScanLine, Image, QrCode, Activity, Info, Box, Check, ArrowRight, Truck, Factory, Store, Clock, X, RefreshCw, Zap, SwitchCamera, FileText, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Html5Qrcode } from 'html5-qrcode';

const ScanPage = () => {
  const { scanMedicine, analyzePill, t } = useAppContext();
  const [method, setMethod] = useState('upload'); // 'upload', 'camera', 'pill'
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [pillResult, setPillResult] = useState(null);
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState("environment");
  
  const fileInputRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setError('');
      stopCamera();
    }
  };

  const startCamera = async () => {
    setMethod('camera');
    setResult(null);
    setPillResult(null);
    setError('');
    
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      setError("Camera requires a secure context (HTTPS or localhost).");
      return;
    }

    setIsCameraActive(true);

    setTimeout(async () => {
      try {
        const html5QrCode = new Html5Qrcode("reader");
        html5QrCodeRef.current = html5QrCode;
        await html5QrCode.start({ facingMode: cameraFacing }, { fps: 10, qrbox: { width: 250, height: 250 } }, onScanSuccess);
      } catch (err) {
        setError(`Camera Error: ${err.message}`);
        setIsCameraActive(false);
      }
    }, 300);
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        await html5QrCodeRef.current.clear();
      } catch (err) {}
    }
    setIsCameraActive(false);
  };

  const onScanSuccess = async (decodedText) => {
    await stopCamera();
    setIsScanning(true);
    const res = await scanMedicine({ batchId: decodedText });
    if (res.success) setResult(res.data);
    else setError(res.message);
    setIsScanning(false);
  };

  const handleStartScan = async () => {
    if (!image) { setError('Please provide an image.'); return; }
    setIsScanning(true);
    setResult(null);
    setPillResult(null);
    setError('');

    const formData = new FormData();
    formData.append('image', image);
    
    if (method === 'pill') {
      const res = await analyzePill(formData);
      if (res.success) setPillResult(res.data);
      else setError(res.message);
    } else {
      const res = await scanMedicine(formData);
      if (res.success) setResult(res.data);
      else setError(res.message);
    }
    setIsScanning(false);
  };

  const reset = () => {
    stopCamera();
    setResult(null);
    setPillResult(null);
    setImage(null);
    setIsScanning(false);
    setError('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Verify & Analyze</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Verify medicine packaging or analyze loose pills using AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        <div className="space-y-8">
          <div className="bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl flex gap-2 overflow-x-auto">
            <button onClick={() => { setMethod('upload'); stopCamera(); reset(); }} className={`flex-1 min-w-max py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${method === 'upload' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}><Upload className="w-5 h-5" /> Box Upload</button>
            <button onClick={() => { setMethod('pill'); stopCamera(); reset(); }} className={`flex-1 min-w-max py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${method === 'pill' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}><Activity className="w-5 h-5" /> Pill Analysis</button>
            <button onClick={startCamera} className={`flex-1 min-w-max py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${method === 'camera' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}><Camera className="w-5 h-5" /> Live QR</button>
          </div>

          <div className="relative aspect-square bg-black rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-slate-100 dark:border-slate-800">
            <AnimatePresence mode="wait">
              {isCameraActive ? (
                <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full relative">
                  <div id="reader" className="w-full h-full"></div>
                  <button onClick={reset} className="absolute top-6 right-6 p-3 bg-red-600 text-white rounded-full z-30"><X className="w-6 h-6" /></button>
                </motion.div>
              ) : (
                <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => fileInputRef.current.click()} className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                  {image ? <img src={URL.createObjectURL(image)} className="w-full h-full object-cover" /> : (
                    <div className="text-center p-8">
                      <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 text-blue-500"><Upload className="w-10 h-10" /></div>
                      <h3 className="text-xl font-bold text-white mb-2">{method === 'pill' ? "Upload Pill Photo" : "Upload Box Photo"}</h3>
                      <p className="text-slate-400">AI will analyze visual features</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            {(isScanning || isCameraActive) && <motion.div animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute w-full h-[2px] bg-blue-500 shadow-[0_0_15px_#3b82f6] z-40" />}
          </div>

          {method !== 'camera' && (
            <button onClick={handleStartScan} disabled={!image || isScanning} className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-4 transition-all ${!image || isScanning ? 'bg-slate-800 text-slate-500' : 'bg-blue-600 text-white shadow-xl shadow-blue-500/30'}`}>
              {isScanning ? <><Activity className="w-6 h-6 animate-spin" /> Analyzing...</> : <><Zap className="w-7 h-7" /> {method === 'pill' ? 'Run AI Pill Analysis' : 'Run Box Verification'}</>}
            </button>
          )}

          {error && <div className="p-5 bg-red-50 text-red-600 rounded-2xl border border-red-100 flex items-center gap-3"><AlertTriangle className="w-6 h-6" /> {error}</div>}
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!result && !pillResult ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 p-12 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center h-full min-h-[500px]">
                <Activity className="w-16 h-16 text-slate-200 mb-6" />
                <h4 className="text-2xl font-black text-slate-300">Analysis Report</h4>
                <p className="text-slate-400 mt-2">Upload or scan to generate a detailed report.</p>
              </motion.div>
            ) : result ? (
              <motion.div key="box-result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-8">
                  <span className={`px-4 py-2 rounded-full font-black text-xs ${result.status === 'Genuine' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{result.status.toUpperCase()}</span>
                  <div className="text-right"><p className="text-[10px] font-black text-slate-400">TRUST SCORE</p><p className="text-4xl font-black text-blue-600">{result.trustScore}%</p></div>
                </div>
                <h3 className="text-3xl font-black dark:text-white mb-6">{result.medicine.name}</h3>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-bold text-slate-400">AI MATCH</p><p className="text-xl font-black dark:text-white">{result.aiMatch}%</p></div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-bold text-slate-400">OCR</p><p className="text-xl font-black text-green-600">PASSED</p></div>
                </div>
                <button onClick={reset} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black flex items-center justify-center gap-2 mt-4">New Scan <ArrowRight className="w-5 h-5" /></button>
              </motion.div>
            ) : (
              <motion.div key="pill-result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border-4 border-blue-100 dark:border-blue-900">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg"><FileText className="w-8 h-8" /></div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Confidence</p>
                    <p className="text-5xl font-black text-blue-600">{pillResult.matchPercentage}%</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className={`p-6 rounded-3xl border-2 flex items-center gap-4 ${pillResult.risk === 'Low' ? 'bg-green-50 border-green-200 text-green-700' : pillResult.risk === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                    <AlertCircle className="w-10 h-10" />
                    <div><p className="text-xs font-black uppercase">Risk Level</p><p className="text-2xl font-black">{pillResult.risk}</p></div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black dark:text-white mb-2">Identified as: {pillResult.possibleMedicine}</h3>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-500">Shape: {pillResult.properties.shape}</span>
                      <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-500">Color: {pillResult.properties.color}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl">
                    <h4 className="text-sm font-black mb-3 text-slate-400 uppercase">Recommendation</h4>
                    <p className="font-bold text-slate-700 dark:text-slate-200 leading-relaxed">{pillResult.recommendation}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {pillResult.detectedFeatures.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-500"><Check className="w-4 h-4 text-green-500" /> {f}</div>
                    ))}
                  </div>

                  <button onClick={reset} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">Analyze Another Pill</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default ScanPage;
