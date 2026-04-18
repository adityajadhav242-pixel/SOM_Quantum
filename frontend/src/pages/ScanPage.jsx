import React, { useState, useRef, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, CheckCircle, AlertTriangle, ScanLine, Image, QrCode, Activity, Info, Box, Check, ArrowRight, Truck, Factory, Store, Clock, X, RefreshCw, Zap, SwitchCamera, FileText, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Html5Qrcode } from 'html5-qrcode';

const ScanPage = () => {
  const { scanMedicine, analyzePill, t, speak, language } = useAppContext();
  const [method, setMethod] = useState('upload'); // 'upload', 'camera', 'pill'
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [pillResult, setPillResult] = useState(null);
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState("environment");
  const [showSampleQr, setShowSampleQr] = useState(false);
  const [sampleBatch, setSampleBatch] = useState('BTH-1001');
  const availableSamples = ['BTH-1001', 'BTH-2002', 'BTH-4004', 'BTH-7007', 'BTH-1010'];
  const [batchInput, setBatchInput] = useState('');
  
  const fileInputRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const handleInit = async () => {
      if (!isCameraActive || !mounted) return;
      let element = document.getElementById("reader");
      if (!element) {
        for (let i = 0; i < 20; i++) {
          element = document.getElementById("reader");
          if (element) break;
          await new Promise(r => setTimeout(r, 100));
        }
      }
      if (!element) { setError("Camera viewport failed."); setIsCameraActive(false); return; }
      try {
        if (html5QrCodeRef.current?.isScanning) await html5QrCodeRef.current.stop();
        const html5QrCode = new Html5Qrcode("reader");
        html5QrCodeRef.current = html5QrCode;
        await html5QrCode.start({ facingMode: cameraFacing }, { fps: 20, qrbox: (w, h) => ({ width: Math.min(w, h) * 0.7, height: Math.min(w, h) * 0.7 }) }, onScanSuccess);
      } catch (err) { console.error(err); }
    };
    handleInit();
    return () => { mounted = false; if (html5QrCodeRef.current?.isScanning) html5QrCodeRef.current.stop(); };
  }, [isCameraActive, cameraFacing]);

  const startCamera = () => { setMethod('camera'); setResult(null); setPillResult(null); setError(''); setIsCameraActive(true); };
  const stopCamera = async () => { if (html5QrCodeRef.current?.isScanning) await html5QrCodeRef.current.stop(); setIsCameraActive(false); };
  const onScanSuccess = async (decodedText) => { 
    await stopCamera(); 
    setIsScanning(true); 
    const res = await scanMedicine({ batchId: decodedText }); 
    if (res.success) {
      setResult(res.data);
      // Voice feedback for camera scan
      if (res.data) {
        const feedback = language === 'hi' ? 
          `असली दवा मिली है। नाम: ${res.data.medicine?.name}` :
          language === 'mr' ?
          `अस्सल औषध सापडले. नाव: ${res.data.medicine?.name}` :
          `Genuine medicine found. Name: ${res.data.medicine?.name}`;
        speak(feedback);
      }
    } else {
      setError(res.message);
    }
    setIsScanning(false); 
  };

  const captureFrame = async () => {
    const video = document.querySelector('#reader video');
    if (!video) return;
    setIsScanning(true);
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.95));
    const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
    setImage(file);
    const formData = new FormData(); formData.append('image', file);
    const res = await scanMedicine(formData);
    if (res.success) { 
        setResult(res.data);
        // Automatic voice feedback for scan results
        if (res.data) {
            const feedback = language === 'hi' ? 
            `यह दवा ${res.data.status === 'Genuine' ? 'असली' : 'संदिग्ध'} है। नाम: ${res.data.medicine?.name || 'अज्ञात'}` :
            language === 'mr' ?
            `हे औषध ${res.data.status === 'Genuine' ? 'अस्सल' : 'संशयास्पद'} आहे. नाव: ${res.data.medicine?.name || 'अज्ञात'}` :
            `This medicine is ${res.data.status}. Name: ${res.data.medicine?.name || 'Unknown'}`;
            speak(feedback);
        }
        stopCamera(); 
    } else setError(res.message);
    setIsScanning(false);
  };

  const handleStartScan = async () => {
    if (!image) return;
    setIsScanning(true); setResult(null); setPillResult(null); setError('');
    const formData = new FormData(); formData.append('image', image);
    const res = method === 'pill' ? await analyzePill(formData) : await scanMedicine(formData);
    if (res.success) {
      if (method === 'pill') {
        setPillResult(res.data);
        const msg = language === 'hi' ? `गोली का विश्लेषण पूरा हुआ। यह ${res.data.possibleMedicine} हो सकती है। जोखिम ${res.data.risk} है।` :
                    language === 'mr' ? `गोळीचे विश्लेषण पूर्ण झाले. हे ${res.data.possibleMedicine} असू शकते. जोखीम ${res.data.risk} आहे.` :
                    `Pill analysis complete. This could be ${res.data.possibleMedicine}. Risk is ${res.data.risk}.`;
        speak(msg);
      } else {
        setResult(res.data);
        const msg = language === 'hi' ? `यह दवा ${res.data.status === 'Genuine' ? 'असली' : 'संदिग्ध'} है।` :
                    language === 'mr' ? `हे औषध ${res.data.status === 'Genuine' ? 'खरे' : 'संशयास्पद'} आहे।` :
                    `This medicine is ${res.data.status}.`;
        speak(msg);
      }
    } else {
      setError(res.message);
      speak(res.message);
    }
    setIsScanning(false);
  };

  const reset = () => { stopCamera(); setResult(null); setPillResult(null); setImage(null); setIsScanning(false); setError(''); };

  const handlePdfDownload = () => {
    try {
      if (!result) return;
      const safeId = (result.medicine?.batchId || 'REPORT').replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `SOM_Receipt_${safeId}.pdf`;
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      
      doc.setFillColor(15, 23, 42); doc.rect(0, 0, 595, 120, 'F');
      doc.setTextColor(255, 255, 255); doc.setFontSize(36); doc.setFont(undefined, 'bold'); doc.text('SOM', 50, 70);
      doc.setFontSize(12); doc.text('OFFICIAL AUTHENTICITY CERTIFICATE', 50, 95);
      
      doc.setTextColor(15, 23, 42); let y = 170;
      const field = (l, v, b = false) => {
        doc.setFontSize(11); doc.setFont(undefined, 'bold'); doc.text(`${l}:`, 50, y);
        doc.setFont(undefined, b ? 'bold' : 'normal');
        if (b) doc.setTextColor(37, 99, 235);
        doc.text(String(v || 'N/A'), 180, y);
        doc.setTextColor(15, 23, 42); y += 22;
      };

      field('Medicine Name', result.medicine?.name, true);
      field('Batch ID', result.medicine?.batchId, true);
      field('Manufacturer', result.medicine?.manufacturer);
      field('Expiry', result.medicine?.expiry ? new Date(result.medicine.expiry).toLocaleDateString() : 'N/A');
      field('Status', result.status?.toUpperCase(), true);
      field('Trust Score', `${result.trustScore}%`);
      
      y += 20;
      doc.setFont(undefined, 'bold'); doc.text("LEDGER AUDIT TRAIL:", 50, y);
      y += 15;
      doc.setFont(undefined, 'normal'); doc.setFontSize(9);
      if (result.history) {
        result.history.forEach(h => {
          doc.text(`> ${h.stage}: Verified by ${h.updatedBy || 'System'}`, 60, y);
          y += 16;
        });
      }
      doc.save(filename);
    } catch (e) { alert("Download failed."); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Verify & Analyze</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Instant AI-driven verification for medicine packaging and pills.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div className="bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[2rem] flex gap-2 overflow-x-auto">
            <button onClick={() => { setMethod('upload'); stopCamera(); reset(); }} className={`flex-1 min-w-max py-3 px-6 rounded-2xl flex items-center justify-center gap-2 font-black transition-all ${method === 'upload' ? 'bg-white dark:bg-slate-700 shadow-xl text-blue-600' : 'text-slate-500'}`}><Upload className="w-5 h-5" /> Box Upload</button>
            <button onClick={() => { setMethod('pill'); stopCamera(); reset(); }} className={`flex-1 min-w-max py-3 px-6 rounded-2xl flex items-center justify-center gap-2 font-black transition-all ${method === 'pill' ? 'bg-white dark:bg-slate-700 shadow-xl text-blue-600' : 'text-slate-500'}`}><Activity className="w-5 h-5" /> Pill Analysis</button>
            <button onClick={startCamera} className={`flex-1 min-w-max py-3 px-6 rounded-2xl flex items-center justify-center gap-2 font-black transition-all ${method === 'camera' ? 'bg-white dark:bg-slate-700 shadow-xl text-blue-600' : 'text-slate-500'}`}><Camera className="w-5 h-5" /> Live QR</button>
          </div>

          <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-[1.5rem] shadow-lg border border-slate-100 dark:border-slate-800">
            <div className="flex-1 relative">
              <input type="text" placeholder="Enter Batch ID manually..." value={batchInput} onChange={(e) => setBatchInput(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl font-bold border-2 border-transparent focus:border-blue-500 outline-none transition-all" />
              <Box className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
            <button onClick={async () => {
              if (!batchInput.trim()) return;
              setIsScanning(true); setError(''); setResult(null);
              const res = await scanMedicine({ batchId: batchInput.trim() });
              if (res.success) setResult(res.data); else setError(res.message);
              setIsScanning(false);
            }} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black shadow-lg hover:bg-blue-700">Verify</button>
          </div>

          <div className="relative aspect-square bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-slate-100 dark:border-slate-800">
            <AnimatePresence mode="wait">
              {isCameraActive ? (
                <motion.div key="cam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full relative">
                  <div id="reader" className="w-full h-full"></div>
                  <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 z-10">
                    <button onClick={captureFrame} className="px-8 py-4 bg-blue-600 text-white rounded-full font-black shadow-xl hover:bg-blue-700 transition-all flex items-center gap-2"><ScanLine /> Capture Label</button>
                    <button onClick={() => setCameraFacing(f => f === "environment" ? "user" : "environment")} className="p-4 bg-white/20 backdrop-blur-md text-white rounded-full"><SwitchCamera /></button>
                  </div>
                  <button onClick={stopCamera} className="absolute top-6 right-6 p-3 bg-red-600 text-white rounded-full z-10"><X /></button>
                </motion.div>
              ) : (
                <motion.div key="up" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => fileInputRef.current.click()} className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                  <input type="file" ref={fileInputRef} onChange={(e) => setImage(e.target.files[0])} className="hidden" accept="image/*" />
                  {image ? <img src={URL.createObjectURL(image)} className="w-full h-full object-cover" /> : (
                    <div className="text-center p-12">
                      <div className="w-24 h-24 bg-blue-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 text-blue-500"><Upload className="w-10 h-10" /></div>
                      <h3 className="text-2xl font-black text-white mb-2">Upload {method === 'pill' ? 'Pill' : 'Box'}</h3>
                      <p className="text-slate-500 text-sm">Tap to select from gallery</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            {isScanning && <div className="absolute inset-0 bg-blue-600/20 backdrop-blur-md flex items-center justify-center z-20"><Activity className="w-16 h-16 animate-spin text-blue-600" /></div>}
            {(isScanning || isCameraActive) && <motion.div animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 3, repeat: Infinity }} className="absolute w-full h-1 bg-blue-500 shadow-[0_0_20px_#3b82f6] z-10" />}
          </div>

          {method !== 'camera' && (
            <button onClick={handleStartScan} disabled={!image || isScanning} className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-2xl shadow-2xl shadow-blue-500/30 hover:bg-blue-700 transition-all flex items-center justify-center gap-4">
              {isScanning ? <Activity className="animate-spin" /> : <Zap className="w-8 h-8" />}
              {isScanning ? 'Processing...' : 'Run Analysis'}
            </button>
          )}

          <div className="flex justify-center">
            <button onClick={() => setShowSampleQr(!showSampleQr)} className="text-sm font-bold text-slate-500 flex items-center gap-2 hover:text-blue-500 transition-colors">
              <QrCode className="w-4 h-4" /> {showSampleQr ? 'Hide' : 'Show'} Sample QRs
            </button>
          </div>

          <AnimatePresence>
            {showSampleQr && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="p-6 bg-white dark:bg-slate-900 rounded-[2rem] border-2 border-blue-500/10 text-center shadow-xl">
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {availableSamples.map(s => (
                    <button key={s} onClick={() => setSampleBatch(s)} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${sampleBatch === s ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{s}</button>
                  ))}
                </div>
                <div className="bg-white p-6 rounded-3xl inline-block shadow-inner">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${sampleBatch}`} className="mx-auto" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {error && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-red-50 text-red-600 rounded-3xl border border-red-100 flex items-center gap-4 font-black"><AlertTriangle className="w-8 h-8" /> {error}</motion.div>}
        </div>

        <div className="relative min-h-[600px]">
          <AnimatePresence mode="wait">
            {!result && !pillResult ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-center p-12">
                <Activity className="w-20 h-20 text-slate-200 dark:text-slate-800 mb-6" />
                <h4 className="text-2xl font-black text-slate-300 dark:text-slate-700">Awaiting Data</h4>
                <p className="text-slate-400 mt-2 text-sm">Scan or upload to generate a clinical authenticity report.</p>
              </motion.div>
            ) : result ? (
              <motion.div key="res" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-8">
                  <span className={`px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest ${result.status === 'Genuine' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{result.status}</span>
                  <div className="text-right"><p className="text-[10px] font-black text-slate-400 uppercase">Trust Score</p><p className="text-5xl font-black text-blue-600">{result.trustScore}%</p></div>
                </div>
                <h3 className="text-3xl font-black dark:text-white mb-6 leading-tight">{result.medicine?.name}</h3>
                
                {/* RESTORED DETAILS GRID */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-black text-slate-400 mb-1">AI MATCH</p><p className="text-xl font-black dark:text-white">{result.aiMatch}%</p></div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-black text-slate-400 mb-1">BATCH ID</p><p className="text-lg font-black dark:text-white truncate">{result.medicine?.batchId}</p></div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-black text-slate-400 mb-1">MANUFACTURER</p><p className="text-xs font-black dark:text-white truncate">{result.medicine?.manufacturer}</p></div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center"><p className="text-[10px] font-black text-slate-400 mb-1">EXPIRY</p><p className="text-xs font-black dark:text-white truncate">{result.medicine?.expiry ? new Date(result.medicine.expiry).toLocaleDateString() : 'N/A'}</p></div>
                </div>

                {/* OCR SECTION */}
                {result.ocrExtractedText && (
                  <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">OCR Extracted Text</p>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 line-clamp-2 italic">{result.ocrExtractedText}</p>
                  </div>
                )}

                <div className="p-5 bg-amber-50 dark:bg-amber-900/20 rounded-2xl text-sm font-bold text-amber-800 dark:text-amber-200 mb-8 border border-amber-100 dark:border-amber-800">{result.recommendation}</div>
                
                <div className="space-y-3">
                  <button onClick={reset} className="w-full py-4 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-slate-500 hover:bg-slate-50 transition-all">New Scan</button>
                  <button onClick={handlePdfDownload} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black shadow-2xl flex items-center justify-center gap-4 hover:bg-black transition-all">
                    <FileText className="w-6 h-6" /> DOWNLOAD OFFICIAL PDF
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="pill" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-2xl border-4 border-blue-50 dark:border-blue-900">
                <div className="flex justify-between mb-8">
                  <div className="p-5 bg-blue-600 text-white rounded-[2rem] shadow-lg shadow-blue-500/30"><Activity className="w-10 h-10" /></div>
                  <div className="text-right"><p className="text-[10px] font-black text-slate-400">AI CONFIDENCE</p><p className="text-5xl font-black text-blue-600">{pillResult.matchPercentage}%</p></div>
                </div>
                <div className={`p-8 rounded-[2rem] mb-8 text-center border-2 ${pillResult.risk === 'Low' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}>
                  <p className="text-xs font-black uppercase tracking-widest mb-1">Risk Assessment</p>
                  <p className="text-3xl font-black">{pillResult.risk}</p>
                </div>
                <h3 className="text-3xl font-black dark:text-white mb-4">ID: {pillResult.possibleMedicine}</h3>
                <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-[2rem] mb-10 font-bold italic text-slate-600 dark:text-slate-300">"{pillResult.recommendation}"</div>
                <button onClick={reset} className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black">Analyze Next Pill</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ScanPage;
