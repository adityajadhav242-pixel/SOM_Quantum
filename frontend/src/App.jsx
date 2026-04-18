import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ScanPage from './pages/ScanPage';
import Dashboard from './pages/Dashboard';
import BlockchainPage from './pages/BlockchainPage';
import SOSPage from './pages/SOSPage';
import Login from './pages/Login';
import Settings from './pages/Settings';
import MedicineInfo from './pages/MedicineInfo';

function App() {
  return (
    <Router>
      <div className="font-sans text-slate-800 dark:text-slate-200 bg-[#f8fafc] dark:bg-slate-900 min-h-screen transition-colors duration-300">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/blockchain" element={<BlockchainPage />} />
            <Route path="/sos" element={<SOSPage />} />
            <Route path="/login" element={<Login />} /> 
            <Route path="/settings" element={<Settings />} /> 
            <Route path="/info" element={<MedicineInfo />} /> 
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
