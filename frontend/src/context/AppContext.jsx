import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const translations = {
  en: {
    home: "Home", scan: "Scan", dashboard: "Dashboard", blockchain: "Blockchain", 
    sos: "SOS", settings: "Settings", login: "Login", logout: "Logout", info: "Info",
    track: "Track",
    detect_fake: "Detect Fake Medicines",
    with_ai: "with AI & Blockchain",
    hero_sub: "SOM ensures the safety of your medicine through advanced optical character recognition, AI-powered verification, and an immutable blockchain ledger.",
    scan_now: "Scan Medicine",
    track_medicine: "Track Medicine",
    view_ledger: "View Ledger",
    verified_100: "100% Verified",
    secure_supply: "Secure supply chain tracking from manufacturer to you.",
    how_protects: "How SOM Protects You",
    how_protects_sub: "Our multi-layered approach ensures that counterfeit medicines never reach your hands.",
    smart_ocr: "Smart OCR Scanning",
    smart_ocr_desc: "Extracts text and batch numbers instantly from medicine packaging.",
    ai_verif: "AI Verification",
    ai_verif_desc: "Analyzes packaging details to flag suspicious or counterfeit drugs.",
    blockchain_ledger: "Blockchain Ledger",
    blockchain_desc: "Tracks the entire journey of the medicine, making tampering impossible.",
    verify_auth: "Verify Authenticity",
    choose_method: "Choose a method to scan the medicine packaging or pill.",
    qr_code: "QR Code",
    upload_image: "Upload Image",
    live_camera: "Live Camera",
    click_upload: "Click to Upload",
    drag_drop: "or drag and drop your image",
    capture_photo: "Capture Photo",
    start_scan: "Start AI Scan",
    try_another: "Try Another Image",
    ai_analyzing: "AI Analyzing Shape, Color & OCR...",
    genuine_med: "Genuine Medicine",
    suspicious_med: "Suspicious Medicine",
    trust_score: "Trust Score (AI + OCR + Blockchain)",
    scan_another: "Scan Another",
    match_percent: "Match Percentage",
    matched_verified: "Matched with verified medicine",
    mismatch_detected: "Mismatch detected",
    dosage_recommendation: "Dosage Recommendations",
    child_dosage: "Child (under 12)",
    adult_dosage: "Adult",
    elderly_dosage: "Elderly",
    consult_doctor: "Consult your doctor before taking this medication.",
    voice_listening: "Listening...",
    voice_start: "Voice commands activated.",
    name: "Name",
    batch: "Batch",
    expiry: "Expiry"
  },
  mr: {
    home: "मुख्य", scan: "स्कॅन", dashboard: "डॅशबोर्ड", blockchain: "ब्लॉकचेन",
    sos: "आकस्मिक", settings: "सेटिंग्ज", login: "लॉगिन", logout: "लॉगआउट", info: "माहिती",
    track: "ट्रॅक",
    detect_fake: "खोट्या औषधांचा शोध घ्या",
    with_ai: "AI आणि ब्लॉकचेन सह",
    hero_sub: "SOM प्रगत ऑप्टिकल कॅरेक्टर ओळख, AI-शक्तीकरण सत्यापन आणि अपरिवर्तनीय ब्लॉकचेन लेजरद्वारे आपल्या औषधाची सुरक्षा सुनिश्चित करते.",
    scan_now: "स्कॅन करा",
    track_medicine: "औषध ट्रॅक करा",
    view_ledger: "लेजर पहा",
    verified_100: "100% सत्यापित",
    secure_supply: "उत्पादकापासून आपल्यापर्यंत सुरक्षित पुरवठा साखळी ट्रॅकिंग.",
    how_protects: "SOM आपले कसे सुरक्षित करते",
    how_protects_sub: "आमचा बहु-स्तरीय दृष्टिकोन सुनिश्चित करतो की बनावट औषधे कधीच आपल्यापर्यंत पोहोचू नयेत.",
    smart_ocr: "स्मार्ट OCR स्कॅनिंग",
    smart_ocr_desc: "पॅकेजिंगमधून लगेच मजकूर आणि बॅच नंबर काढतो.",
    ai_verif: "AI सत्यापन",
    ai_verif_desc: "पॅकेजिंग तपशीलांचे विश्लेषण करून संशयास्पद वस्तू चिन्हांकित करते.",
    blockchain_ledger: "ब्लॉकचेन लेजर",
    blockchain_desc: "औषधाची संपूर्ण यात्रा ट्रॅक करते, छेडछाड अयोग्य करते.",
    verify_auth: "प्रामाणिकता तपासा",
    choose_method: "पॅकेजिंग किंवा गोळी स्कॅन करण्यासाठी एक पद्धत निवडा.",
    qr_code: "QR कोड",
    upload_image: "छायाचित्र अपलोड करा",
    live_camera: "लाइव्ह कॅमेरा",
    click_upload: "अपलोड करण्यासाठी क्लिक करा",
    drag_drop: "किंवा आपले छायाचित्र ड्रॅग आणि ड्रॉप करा",
    capture_photo: "छायाचित्र काढा",
    start_scan: "AI स्कॅन प्रारंभ करा",
    try_another: "दुसरे प्रयत्न करा",
    ai_analyzing: "AI आकार, रंग आणि OCR विश्लेषित करत आहे...",
    genuine_med: "खरे औषध",
    suspicious_med: "शंकास्पद औषध",
    trust_score: "ट्रस्ट स्कोर (AI + OCR + ब्लॉकचेन)",
    scan_another: "दुसरे स्कॅन",
    match_percent: "जुळणी टक्केवारी",
    matched_verified: "सत्यापित औषधाशी जुळले",
    mismatch_detected: "जुळणी नाही आढळली",
    dosage_recommendation: "डोस शिफारसी",
    child_dosage: "लहान मुलं (12 पेक्षा कमी)",
    adult_dosage: "प्रौढ",
    elderly_dosage: "वयोवृद्ध",
    consult_doctor: "हे औषध घेण्यापूर्वी आपला डॉक्टराला सल्ला घ्या.",
    voice_listening: "ऐकत आहोत...",
    voice_start: "वॉइस कमांड सक्रिय.",
    name: "नाव",
    batch: "बॅच",
    expiry: "कालबाह्यता"
  },
  hi: {
    home: "मुख्य", scan: "स्कैन", dashboard: "डैशबोर्ड", blockchain: "ब्लॉकचेन",
    sos: "आपातकालीन", settings: "सेटिंग्स", login: "लॉगिन", logout: "लॉगआउट", info: "जानकारी",
    track: "ट्रैक",
    detect_fake: "नकली दवा का पता लगाएं",
    with_ai: "एआई और ब्लॉकचेन के साथ",
    hero_sub: "SOM उन्नत ऑप्टिकल कैरेक्टर रिकग्निशन, AI-संचालित सत्यापन और एक अपरिवर्तनीय ब्लॉकचेन लेजर के माध्यम से आपकी दवा की सुरक्षा सुनिश्चित करता है।",
    scan_now: "स्कैन करें",
    track_medicine: "ट्रैक करें",
    view_ledger: "लेज़र देखें",
    verified_100: "100% सत्यापित",
    secure_supply: "निर्माता से आप तक सुरक्षित आपूर्ति श्रृंखला ट्रैकिंग।",
    how_protects: "SOM आपकी सुरक्षा कैसे करता है",
    how_protects_sub: "हमारा बहु-स्तरीय दृष्टिकोण यह सुनिश्चित करता है कि नकली दवाएं आपके हाथों तक कभी न पहुंचें।",
    smart_ocr: "स्मार्ट ओसीआर स्कैनिंग",
    smart_ocr_desc: "दवा की पैकेजिंग से तुरंत टेक्स्ट और बैच नंबर निकालता है।",
    ai_verif: "एआई सत्यापन",
    ai_verif_desc: "संदिग्ध या नकली दवाओं को चिह्नित करने के लिए पैकेजिंग विवरण का विश्लेषण करता है।",
    blockchain_ledger: "ब्लॉकचेन लेजर",
    blockchain_desc: "दवा की पूरी यात्रा को ट्रैक करता है, जिससे छेड़छाड़ असंभव हो जाती है।",
    verify_auth: "प्रामाणिकता सत्यापित करें",
    choose_method: "दवा की पैकेजिंग या गोली को स्कैन करने के लिए एक तरीका चुनें।",
    qr_code: "क्यूआर कोड",
    upload_image: "छवि अपलोड करें",
    live_camera: "लाइव कैमरा",
    click_upload: "अपलोड करने के लिए क्लिक करें",
    drag_drop: "या अपनी छवि खींचें और छोड़ें",
    capture_photo: "फोटो लें",
    start_scan: "एआई स्कैन शुरू करें",
    try_another: "दूसरी छवि आज़माएं",
    ai_analyzing: "एआई आकार, रंग और ओसीआर का विश्लेषण कर रहा है...",
    genuine_med: "असली दवा",
    suspicious_med: "संदिग्ध दवा",
    trust_score: "ट्रस्ट स्कोर (एआई + ओसीआर + ब्लॉकचेन)",
    scan_another: "दूसरा स्कैन करें",
    match_percent: "मैच प्रतिशत",
    matched_verified: "सत्यापित दवा के साथ मिलान",
    mismatch_detected: "बेमेल पाया गया",
    dosage_recommendation: "खुराक की सिफारिशें",
    child_dosage: "बच्चा (12 से कम)",
    adult_dosage: "वयस्क",
    elderly_dosage: "बुजुर्ग",
    consult_doctor: "यह दवा लेने से पहले अपने डॉक्टर से सलाह लें।",
    voice_listening: "सुन रहे हैं...",
    voice_start: "वॉयस कमांड सक्रिय।",
    name: "नाम",
    batch: "बैच",
    expiry: "समय सीमा"
  }
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  useEffect(() => localStorage.setItem('language', language), [language]);
  
  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  const t = (key) => translations[language]?.[key] || translations['en'][key] || key;

  const speak = (text, lang = language) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = { en: 'en-US', hi: 'hi-IN', mr: 'mr-IN' };
    utterance.lang = langMap[lang] || 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      setUser(res.data.user);
      setToken(res.data.token);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    }
  };

  const signup = async (userData) => {
    try {
      await axios.post(`${API_BASE_URL}/auth/signup`, userData);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Signup failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  // Medicine APIs
  const addMedicine = async (medData) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/medicine/add`, medData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Failed to add medicine' };
    }
  };

  const updateStage = async (updateData) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/medicine/update-stage`, updateData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Failed to update stage' };
    }
  };

  const trackMedicine = async (batchId) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/medicine/track/${batchId}`);
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Tracking failed' };
    }
  };

  const scanMedicine = async (payload) => {
    try {
      // If payload is FormData (image upload), send as multipart
      if (payload instanceof FormData) {
        const res = await axios.post(`${API_BASE_URL}/scan`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        return { success: true, data: res.data };
      }

      // Otherwise assume JSON payload like { batchId: 'BTH-1001' }
      const res = await axios.post(`${API_BASE_URL}/scan`, payload, {
        headers: { 'Content-Type': 'application/json' }
      });
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Scan failed' };
    }
  };

  const analyzePill = async (formData) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/pill-analysis`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Pill analysis failed' };
    }
  };

  return (
    <AppContext.Provider value={{ 
      theme, setTheme, language, setLanguage, user, setUser, t, speak,
      login, signup, logout, token,
      addMedicine, updateStage, trackMedicine, scanMedicine, analyzePill
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
