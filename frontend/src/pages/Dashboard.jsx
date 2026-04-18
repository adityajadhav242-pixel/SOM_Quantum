import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, AlertTriangle, Clock, Factory, Truck, Store, Plus, Users, Check, X, QrCode, Calendar, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, addMedicine, updateStage, t } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate('/login');
  }, [user]);

  if (!user) return null;

  // Manufacturer Form State
  const [newMed, setNewMed] = useState({ name: '', batchId: '', expiry: '' });
  // Distributor/Pharmacy Form State
  const [updateMed, setUpdateMed] = useState({ batchId: '', stage: '' });

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await addMedicine(newMed);
    if (res.success) {
      setMsg({ type: 'success', text: 'Medicine batch created and added to blockchain ledger!' });
      setNewMed({ name: '', batchId: '', expiry: '' });
    } else {
      setMsg({ type: 'error', text: res.message });
    }
    setLoading(false);
  };

  const handleUpdateStage = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await updateStage(updateMed);
    if (res.success) {
      setMsg({ type: 'success', text: `Supply chain updated: ${updateMed.stage}` });
      setUpdateMed({ batchId: '', stage: '' });
    } else {
      setMsg({ type: 'error', text: res.message });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
            Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              {user.role}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 ${
              user.status === 'Approved' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
            }`}>
              {user.status === 'Approved' ? <Check className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              {user.status}
            </span>
          </div>
        </div>
        
        {user.role === 'Customer' && (
          <Link to="/scan" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20">
            <Plus className="w-5 h-5" />
            New Scan
          </Link>
        )}
      </div>

      {msg.text && (
        <div className={`mb-8 p-4 rounded-xl border flex items-center gap-3 ${
          msg.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
        }`}>
          {msg.type === 'success' ? <Check className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          {msg.text}
        </div>
      )}

      {/* Role-Based Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Manufacturer Controls */}
        {user.role === 'Manufacturer' && user.status === 'Approved' && (
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                  <Factory className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white">Batch Management</h3>
              </div>

              <form onSubmit={handleAddMedicine} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Medicine Name</label>
                  <input
                    type="text"
                    required
                    value={newMed.name}
                    onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                    placeholder="Amoxicillin 500mg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Batch ID</label>
                  <div className="relative">
                    <QrCode className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={newMed.batchId}
                      onChange={(e) => setNewMed({ ...newMed, batchId: e.target.value.toUpperCase() })}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white uppercase"
                      placeholder="BTH-1001"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Expiry Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={newMed.expiry}
                      onChange={(e) => setNewMed({ ...newMed, expiry: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    disabled={loading}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30"
                  >
                    <Plus className="w-5 h-5" />
                    {loading ? 'Processing...' : 'Add to Blockchain'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Distributor/Pharmacy Controls */}
        {(user.role === 'Distributor' || user.role === 'Pharmacy') && user.status === 'Approved' && (
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold dark:text-white">Supply Chain Update</h3>
              </div>

              <form onSubmit={handleUpdateStage} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Medicine Batch ID</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={updateMed.batchId}
                      onChange={(e) => setUpdateMed({ ...updateMed, batchId: e.target.value.toUpperCase() })}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white uppercase"
                      placeholder="BTH-1001"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">New Stage</label>
                  <select
                    required
                    value={updateMed.stage}
                    onChange={(e) => setUpdateMed({ ...updateMed, stage: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 dark:text-white"
                  >
                    <option value="">Select Stage</option>
                    <option value="distributor">In Transit (Distributor)</option>
                    <option value="pharmacy">Received by Pharmacy</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <button
                    disabled={loading}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30"
                  >
                    <Check className="w-5 h-5" />
                    {loading ? 'Processing...' : 'Verify & Update Stage'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Stats Column */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl shadow-blue-500/20">
            <Activity className="w-10 h-10 mb-4 opacity-80" />
            <h4 className="text-slate-100 text-sm font-medium mb-1">System Status</h4>
            <p className="text-3xl font-bold tracking-tight mb-4">Active Ledger</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-blue-100">
                <span>Verified Batches</span>
                <span className="font-bold">1,204</span>
              </div>
              <div className="flex justify-between text-sm text-blue-100">
                <span>Authenticity Rate</span>
                <span className="font-bold">99.8%</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
            <h4 className="font-bold mb-4 dark:text-white">Recent Activity</h4>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium dark:text-slate-200">Batch BTH-00{i} verified</p>
                    <p className="text-xs text-slate-500">2 minutes ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
