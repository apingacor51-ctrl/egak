import React, { useState, useEffect } from 'react';
import { 
  FeatureItem, 
  BaseScriptOption, 
  AppSettings, 
  CreateRecord, 
  FeatureRequest,
  DashboardStats,
  FreeFireDevicePreset
} from '../types';
import { 
  LayoutDashboard, 
  Sliders, 
  Zap, 
  Calendar, 
  Users, 
  FolderGit2, 
  FileCode, 
  HelpCircle, 
  SlidersHorizontal,
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  RefreshCw, 
  Radio, 
  Globe, 
  ShieldAlert,
  Download,
  AlertOctagon,
  Power,
  ChevronRight,
  Eye,
  EyeOff,
  LogOut,
  Save,
  MessageSquareOff,
  Gamepad2
} from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
}

export default function AdminPanel({ onClose, settings, onUpdateSettings }: AdminPanelProps) {
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Active Admin Subsystem Tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'features' | 'base' | 'codes' | 'users' | 'requests' | 'settings' | 'sensiff'>('dashboard');

  // DB States
  const [stats, setStats] = useState<DashboardStats>({ totalCreate: 0, totalDownload: 0, totalRequestFitur: 0, totalUser: 0 });
  const [features, setFeatures] = useState<FeatureItem[]>([]);
  const [baseScripts, setBaseScripts] = useState<BaseScriptOption[]>([]);
  const [requests, setRequests] = useState<FeatureRequest[]>([]);
  const [records, setRecords] = useState<CreateRecord[]>([]);

  // Editing Modals / Form States
  const [editingFeature, setEditingFeature] = useState<FeatureItem | null>(null);
  const [isAddingFeature, setIsAddingFeature] = useState(false);
  const [newFeature, setNewFeature] = useState<Partial<FeatureItem>>({
    name: '',
    description: '',
    category: 'system',
    enabled: true
  });

  const [isAddingScript, setIsAddingScript] = useState(false);
  const [newScript, setNewScript] = useState<Partial<BaseScriptOption>>({
    name: '',
    version: 'v1.0.0',
    moduleSystem: 'CommonJS',
    type: 'Baileys',
    enabled: true
  });

  // Free Fire Preset form states
  const [isAddingFfPreset, setIsAddingFfPreset] = useState(false);
  const [newFfPreset, setNewFfPreset] = useState<Partial<FreeFireDevicePreset>>({
    deviceName: '',
    lihatSekeliling: 100,
    redDotSight: 100,
    scope2x: 100,
    scope4x: 100,
    sniperScope: 100,
    tombolKameraBebas: 100,
    suggestedDpi: 411
  });

  const [showAdminFfPin, setShowAdminFfPin] = useState(false);

  // Load Admin Data on Mount
  useEffect(() => {
    fetchStats();
    fetchFeatures();
    fetchBaseScripts();
    fetchRequests();
    fetchRecords();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchFeatures = async () => {
    try {
      const res = await fetch('/api/features');
      if (res.ok) {
        const data = await res.json();
        setFeatures(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchBaseScripts = async () => {
    try {
      const res = await fetch('/api/base-scripts');
      if (res.ok) {
        const data = await res.json();
        setBaseScripts(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/requests');
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchRecords = async () => {
    try {
      const res = await fetch('/api/records');
      if (res.ok) {
        const data = await res.json();
        setRecords(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Kredensial salah! Gunakan: admin / admin');
    }
  };

  // Feature actions
  const handleToggleFeature = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/features/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !currentStatus })
      });
      if (res.ok) {
        fetchFeatures();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateFeature = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeature.name || !newFeature.description) return;
    try {
      const slugId = newFeature.name.toLowerCase().replace(/\s+/g, '-');
      const res = await fetch('/api/features', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newFeature, id: slugId })
      });
      if (res.ok) {
        setIsAddingFeature(false);
        setNewFeature({ name: '', description: '', category: 'system', enabled: true });
        fetchFeatures();
        fetchStats();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateFeature = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFeature) return;
    try {
      const res = await fetch(`/api/features/${editingFeature.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingFeature)
      });
      if (res.ok) {
        setEditingFeature(null);
        fetchFeatures();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteFeature = async (id: string) => {
    if (!confirm('Apakah anda yakin ingin menghapus fitur ini dari script templates?')) return;
    try {
      const res = await fetch(`/api/features/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchFeatures();
        fetchStats();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Base scripts actions
  const handleCreateScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScript.name) return;
    try {
      const slugId = newScript.name.toLowerCase().replace(/\s+/g, '-');
      const res = await fetch('/api/base-scripts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newScript, id: slugId })
      });
      if (res.ok) {
        setIsAddingScript(false);
        setNewScript({ name: '', version: 'v1.0.0', moduleSystem: 'CommonJS', type: 'Baileys', enabled: true });
        fetchBaseScripts();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteScript = async (id: string) => {
    if (!confirm('Hapus base script template ini?')) return;
    try {
      const res = await fetch(`/api/base-scripts/${id}`, { method: 'DELETE' });
      if (res.ok) fetchBaseScripts();
    } catch (e) {
      console.error(e);
    }
  };

  // Request status change
  const handleUpdateRequestStatus = async (id: string, status: 'approved' | 'rejected', reqName: string, reqDesc: string) => {
    try {
      const res = await fetch(`/api/requests/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchRequests();
        fetchStats();

        // If approved, offer to auto-inject into Features List!
        if (status === 'approved') {
          const addConfirm = confirm(`Request "${reqName}" disetujui! Apakah ingin langsung menambahkannya ke daftar fitur aktif otomatis?`);
          if (addConfirm) {
            const slugId = reqName.toLowerCase().replace(/\s+/g, '-');
            await fetch('/api/features', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                id: slugId,
                name: reqName,
                description: reqDesc,
                category: 'other',
                enabled: true
              })
            });
            fetchFeatures();
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Code coupon operations
  const handleUpdateRecordStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Blocked' ? 'Ready Download' : 'Blocked';
    try {
      await fetch(`/api/records/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      fetchRecords();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (!confirm('Hapus log kode script generator ini?')) return;
    try {
      await fetch(`/api/records/${id}`, { method: 'DELETE' });
      fetchRecords();
      fetchStats();
    } catch (e) {
      console.error(e);
    }
  };

  // Reset DB
  const handleResetDatabase = async () => {
    if (!confirm('PERINGATAN: Ini akan mereset total seluruh database, pengaturan tema, riwayat generate, dan menghapus semua custom fitur kembali ke default pabrik. Lanjutkan?')) return;
    try {
      const res = await fetch('/api/reset-db', { method: 'POST' });
      if (res.ok) {
        alert('Database sukses dikembalikan ke default!');
        fetchFeatures();
        fetchBaseScripts();
        fetchRequests();
        fetchRecords();
        fetchStats();
        // Trigger page refresh to sync App settings
        window.location.reload();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Theme support classes finder
  const getThemeAccentClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'text-cyan-400 border-cyan-500 bg-cyan-950/10';
      case 'neon-green': return 'text-emerald-400 border-emerald-500 bg-emerald-950/10';
      case 'dark-gold': return 'text-amber-400 border-amber-500 bg-amber-950/10';
      case 'neon-purple':
      default:
        return 'text-purple-400 border-purple-500 bg-purple-950/10';
    }
  };

  const getThemeButtonClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'bg-cyan-500 hover:bg-cyan-600 shadow-[0_0_15px_rgba(6,182,212,0.4)] text-black font-semibold';
      case 'neon-green': return 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.4)] text-black font-semibold';
      case 'dark-gold': return 'bg-amber-500 hover:bg-amber-600 shadow-[0_0_15px_rgba(245,158,11,0.4)] text-black font-semibold';
      case 'neon-purple':
      default:
        return 'bg-purple-600 hover:bg-purple-700 shadow-[0_0_15px_rgba(168,85,247,0.4)] text-white font-semibold';
    }
  };

  // LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        <div className="w-full max-w-md p-8 rounded-2xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          <div className="flex justify-end -mt-4 -mr-4">
            <button 
              onClick={onClose}
              id="admin-login-close"
              className="p-1 px-3 text-xs tracking-wider rounded-lg border border-white/10 hover:bg-white/10 text-gray-400 transition"
            >
              KEMBALI
            </button>
          </div>
          
          <div className="text-center mb-8">
            <div className={`inline-flex p-3 rounded-xl ${getThemeAccentClass()} border mb-3`}>
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl font-display font-bold text-white tracking-tight uppercase">
              APIN BOT PANEL ADMIN
            </h2>
            <p className="text-xs text-gray-400 mt-1 font-sans">
              Autentikasi tingkat lanjut untuk mengontrol website & base templates
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5" id="form-admin-login">
            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-widest font-display">Username</label>
              <input 
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                id="admin-user-input"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 font-sans transition-colors"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-widest font-display">Password</label>
              <input 
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                id="admin-pass-input"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 font-sans transition-colors"
                required
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400 flex items-center gap-1.5 p-2 bg-red-950/20 border border-red-500/20 rounded-lg">
                <AlertOctagon className="w-4 h-4 shrink-0" />
                {loginError}
              </p>
            )}

            <button
              type="submit"
              id="admin-btn-login"
              className={`w-full py-3 rounded-xl transition ${getThemeButtonClass()}`}
            >
              Masuk Dashboard Admin
            </button>
          </form>

          <div className="mt-8 pt-4 border-t border-white/5 text-center">
            <p className="text-[10px] font-mono text-cyan-400">
              🔑 HINT: Username: <span className="underline">admin</span> | Password: <span className="underline">admin</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // LOGGED-IN ADMIN CONSOLE
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-gray-200 overflow-hidden font-sans">
      
      {/* Admin Top Header Navigation */}
      <header className="px-6 py-4 bg-slate-900 border-b border-white/5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
          <div className="flex flex-col">
            <span className="text-xs font-mono font-medium text-purple-400 tracking-wider">APIN OFFICIAL</span>
            <h1 className="text-sm font-display font-bold text-white tracking-widest uppercase">
              Dashboard Control Panel v1.4
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end text-right">
            <span className="text-xs font-semibold text-white">Administrator Super</span>
            <span className="text-[10px] font-mono text-emerald-400 leading-none">SERVER ONLINE (PORT 3000)</span>
          </div>

          <button 
            onClick={() => setIsLoggedIn(false)}
            id="admin-sign-out"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/5 hover:bg-red-950/30 hover:text-red-300 border border-white/10 hover:border-red-500/20 rounded-lg transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar
          </button>
          
          <button 
            onClick={onClose}
            id="admin-panel-close"
            className="p-1.5 px-3.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:border-purple-500/50 rounded-lg text-xs font-mono transition"
          >
            TUTUP PANEL
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Control Sidebar */}
        <nav className="w-64 bg-slate-900/60 border-r border-white/5 p-4 flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-gray-500 px-3 uppercase tracking-wider block mb-2">Navigation</span>
            
            <button
              onClick={() => setActiveTab('dashboard')}
              id="admin-tab-dash"
              className={`w-full flex items-center gap-3 px-3  py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'dashboard' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              Overview Stats
            </button>

            <button
              onClick={() => setActiveTab('features')}
              id="admin-tab-feat"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'features' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              Kelola Fitur ({features.length})
            </button>

            <button
              onClick={() => setActiveTab('base')}
              id="admin-tab-base"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'base' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <FolderGit2 className="w-4 h-4 shrink-0" />
              Kelola Base ({baseScripts.length})
            </button>

            <button
              onClick={() => setActiveTab('codes')}
              id="admin-tab-codes"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'codes' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <FileCode className="w-4 h-4 shrink-0" />
              Kode Download ({records.length})
            </button>

            <button
              onClick={() => setActiveTab('users')}
              id="admin-tab-users"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'users' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <Users className="w-4 h-4 shrink-0" />
              Kelola User
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              id="admin-tab-req"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'requests' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              Request Fitur ({requests.filter(r => r.status === 'pending').length})
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              id="admin-tab-set"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'settings' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              Settings Website
            </button>

            <button
              onClick={() => setActiveTab('sensiff')}
              id="admin-tab-sensiff"
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activeTab === 'sensiff' ? 'bg-purple-500/15 text-white border-l-2 border-purple-500 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
            >
              <Gamepad2 className="w-4 h-4 shrink-0 text-orange-400 animate-pulse" />
              Kelola Sensi FF ({settings.ffPresets?.length || 0})
            </button>
          </div>

          <div className="pt-4 border-t border-white/5 space-y-4">
            <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-xl text-xs space-y-2">
              <span className="font-semibold text-red-400 uppercase tracking-wider text-[10px] block">Zona Bahaya Admin</span>
              <p className="text-[10px] text-gray-400">Bersihkan seluruh data transaksi/generator dan kembali ke instalan default.</p>
              <button 
                onClick={handleResetDatabase}
                id="btn-factory-reset"
                className="w-full py-1 text-[10px] md:text-xs text-center border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 rounded text-red-400 font-mono transition"
              >
                💥 FACTORY RESET
              </button>
            </div>
          </div>
        </nav>

        {/* Right Active Content Display Area */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-950">

          {/* 1. DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-medium text-white">Ringkasan Sistem</h2>
                  <p className="text-xs text-gray-400">Statistik real-time generator APIN OFFICIAL.</p>
                </div>
                <button 
                  onClick={() => { fetchStats(); fetchFeatures(); fetchRequests(); fetchRecords(); }}
                  className="p-2 bg-slate-900 border border-white/5 rounded-lg text-gray-400 hover:text-white transition"
                >
                  <RefreshCw className="w-4 h-4 shrink-0" />
                </button>
              </div>

              {/* stats bento grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-900/70 border border-white/5 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10">
                    <Zap className="w-12 h-12 text-purple-400" />
                  </div>
                  <span className="text-xs font-mono text-gray-400">Total Created Bot</span>
                  <p className="text-2xl font-bold font-display text-white mt-1">{stats.totalCreate}</p>
                  <span className="text-[10px] text-purple-400 italic">Script ZIP generated</span>
                </div>

                <div className="p-4 bg-slate-900/70 border border-white/5 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10">
                    <Download className="w-12 h-12 text-cyan-400" />
                  </div>
                  <span className="text-xs font-mono text-gray-400">Total Downloads</span>
                  <p className="text-2xl font-bold font-display text-white mt-1">{stats.totalDownload}</p>
                  <span className="text-[10px] text-cyan-400 italic">Successful fetches</span>
                </div>

                <div className="p-4 bg-slate-900/70 border border-white/5 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10">
                    <HelpCircle className="w-12 h-12 text-amber-400" />
                  </div>
                  <span className="text-xs font-mono text-gray-400">Request Fitur</span>
                  <p className="text-2xl font-bold font-display text-white mt-1">{stats.totalRequestFitur}</p>
                  <span className="text-[10px] text-amber-400 italic">From creative users</span>
                </div>

                <div className="p-4 bg-slate-900/70 border border-white/5 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-3 top-3 opacity-10">
                    <Users className="w-12 h-12 text-emerald-400" />
                  </div>
                  <span className="text-xs font-mono text-gray-400">Total Users (IP)</span>
                  <p className="text-2xl font-bold font-display text-white mt-1">{stats.totalUser}</p>
                  <span className="text-[10px] text-emerald-400 italic">Unique developers</span>
                </div>
              </div>

              {/* Graphic Chart simulation - Custom React flex blocks */}
              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-5">
                <span className="text-xs font-mono text-gray-300 block mb-3">AKTIVITAS GENERATOR PERINGKAT MINGGUAN</span>
                <div className="flex items-end justify-between h-40 pt-4 px-2 border-b border-white/10">
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/20 rounded-t-lg h-12 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-purple-300">12</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Senin</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/35 rounded-t-lg h-24 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-purple-300">24</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Selasa</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/50 rounded-t-lg h-20 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-purple-300">20</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Rabu</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/60 rounded-t-lg h-28 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-purple-200">28</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Kamis</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/40 rounded-t-lg h-16 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-purple-300">16</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Jumat</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-blue-500/40 rounded-t-lg h-32 flex items-end justify-center"><span className="text-[10px] font-mono mb-1 text-blue-300">32</span></div>
                    <span className="text-[10px] text-gray-500 font-mono">Sabtu</span>
                  </div>
                  <div className="flex flex-col items-center w-12 gap-1.5">
                    <div className="w-full bg-purple-500/80 rounded-t-lg h-36 flex items-end justify-center border-t border-purple-400"><span className="text-[10px] font-mono mb-1 text-white">{stats.totalCreate}</span></div>
                    <span className="text-[10px] font-mono text-purple-400">Hari ini</span>
                  </div>
                </div>
              </div>

              {/* Status servers status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-white mb-3">Antrean Server Bot</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs p-2.5 bg-slate-900/85 rounded-xl border border-white/5">
                      <span className="font-mono text-gray-300">CPU LOAD ENGINE</span>
                      <span className="text-emerald-400 font-mono">3.4% (Normal)</span>
                    </div>
                    <div className="flex items-center justify-between text-xs p-2.5 bg-slate-900/85 rounded-xl border border-white/5">
                      <span className="font-mono text-gray-300">RAM USAGE</span>
                      <span className="text-emerald-400 font-mono">112 MB / 512 MB</span>
                    </div>
                    <div className="flex items-center justify-between text-xs p-2.5 bg-slate-900/85 rounded-xl border border-white/5">
                      <span className="font-mono text-gray-300">COMPILER AGENT</span>
                      <span className="text-emerald-400 font-mono">IDLE / READY</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Pemberitahuan Admin</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Semua kode ZIP dibuild 100% menggunakan module Baileys termodifikasi. Perubahan nama bot, logo, dan nomor developer diaktifkan secara instan di sisi klien melalui template bundle manager.
                    </p>
                  </div>
                  <div className="text-[10px] font-mono text-amber-500 mt-4 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/25">
                    ⚙️ INFO: Untuk memodifikasi isi template mentah bot, buka file "/src/data/defaultData.ts".
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* 2. KELOLA FITUR */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-medium text-white">Kelola Fitur Script</h2>
                  <p className="text-xs text-gray-400">Tambah, matikan, atau ubah fitur script WhatsApp bot yang bisa dipilih user.</p>
                </div>
                <button
                  onClick={() => setIsAddingFeature(true)}
                  id="btn-add-feature"
                  className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm transition font-medium"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  Tambah Fitur Baru
                </button>
              </div>

              {/* Add form overlay / conditional render */}
              {isAddingFeature && (
                <form onSubmit={handleCreateFeature} className="p-5 bg-slate-900 border border-purple-500/30 rounded-2xl space-y-4" id="form-add-feature">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Form Tambah Fitur</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Nama Fitur</label>
                      <input 
                        type="text"
                        placeholder="contoh: Auto Download Threads"
                        value={newFeature.name}
                        onChange={e => setNewFeature({ ...newFeature, name: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Kategori</label>
                      <select 
                        value={newFeature.category}
                        onChange={e => setNewFeature({ ...newFeature, category: e.target.value as any })}
                        className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                      >
                        <option value="downloader">Downloader</option>
                        <option value="ai">AI Chat</option>
                        <option value="menu">Menu Anime / Game</option>
                        <option value="group">Group Tools</option>
                        <option value="system">System / VIP Core</option>
                        <option value="other">Lain-lain</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Deskripsi Singkat</label>
                    <input 
                      type="text"
                      placeholder="Unduh video dari platform threads secara instan dengan input link."
                      value={newFeature.description}
                      onChange={e => setNewFeature({ ...newFeature, description: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button 
                      type="button" 
                      onClick={() => setIsAddingFeature(false)}
                      className="px-4 py-2 border border-white/10 text-gray-400 hover:bg-white/5 rounded-xl text-xs transition"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs transition"
                    >
                      Simpan Fitur Ke Template
                    </button>
                  </div>
                </form>
              )}

              {/* Editing feature parameters */}
              {editingFeature && (
                <form onSubmit={handleUpdateFeature} className="p-5 bg-amber-950/15 border border-amber-500/30 rounded-2xl space-y-4" id="form-edit-feature">
                  <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <Edit className="w-4 h-4 shrink-0" />
                    Edit Fitur: {editingFeature.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Nama Fitur</label>
                      <input 
                        type="text"
                        value={editingFeature.name}
                        onChange={e => setEditingFeature({ ...editingFeature, name: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Kategori</label>
                      <select 
                        value={editingFeature.category}
                        onChange={e => setEditingFeature({ ...editingFeature, category: e.target.value as any })}
                        className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500"
                      >
                        <option value="downloader">Downloader</option>
                        <option value="ai">AI Chat</option>
                        <option value="menu">Menu Anime / Game</option>
                        <option value="group">Group Tools</option>
                        <option value="system">System / VIP Core</option>
                        <option value="other">Lain-lain</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Deskripsi Singkat</label>
                    <input 
                      type="text"
                      value={editingFeature.description}
                      onChange={e => setEditingFeature({ ...editingFeature, description: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button 
                      type="button" 
                      onClick={() => setEditingFeature(null)}
                      className="px-4 py-2 border border-white/10 text-gray-400 hover:bg-white/5 rounded-xl text-xs transition"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-amber-500 text-black font-semibold rounded-xl text-xs hover:bg-amber-600 transition"
                    >
                      Perbarui Fitur
                    </button>
                  </div>
                </form>
              )}

              {/* Feature items grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map(f => (
                  <div key={f.id} className="p-4 bg-slate-900 border border-white/5 rounded-xl flex items-start justify-between gap-4 transition-colors hover:border-white/10">
                    <div className="space-y-1">
                      <span className="px-2 py-0.5 bg-slate-800 text-purple-400 rounded text-[9px] font-mono uppercase tracking-wider">
                        {f.category}
                      </span>
                      <h4 className="text-sm font-semibold text-white mt-1">{f.name}</h4>
                      <p className="text-xs text-gray-400 line-clamp-2">{f.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      {/* Active Toggle Switch */}
                      <button
                        onClick={() => handleToggleFeature(f.id, f.enabled)}
                        className={`p-1 px-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${f.enabled ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}
                      >
                        {f.enabled ? 'Aktif' : 'Nonaktif'}
                      </button>

                      <div className="flex items-center gap-1.5 mt-1">
                        <button
                          onClick={() => setEditingFeature(f)}
                          className="p-1 px-2 text-gray-400 hover:text-amber-400 border border-white/5 bg-white/5 rounded transition text-xs"
                          title="Edit Fitur"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteFeature(f.id)}
                          className="p-1 px-2 text-gray-400 hover:text-red-400 border border-white/5 bg-white/5 rounded transition text-xs"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* 3. KELOLA BASE SCRIPT */}
          {activeTab === 'base' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-medium text-white">Kelola Base Template</h2>
                  <p className="text-xs text-gray-400">Konfigurasi compiler dan metadata file module sistem bot.</p>
                </div>
                <button
                  onClick={() => setIsAddingScript(true)}
                  className="flex items-center gap-1 py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm transition font-medium"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  Tambah Base Script
                </button>
              </div>

              {isAddingScript && (
                <form onSubmit={handleCreateScript} className="p-5 bg-slate-900 border border-purple-500/30 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Form Tambah Base Script</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Nama Base</label>
                      <input 
                        type="text"
                        placeholder="contoh: Baileys MD Premium"
                        value={newScript.name}
                        onChange={e => setNewScript({ ...newScript, name: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Versi</label>
                      <input 
                        type="text"
                        placeholder="v1.0.0"
                        value={newScript.version}
                        onChange={e => setNewScript({ ...newScript, version: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Modul System</label>
                      <select 
                        value={newScript.moduleSystem}
                        onChange={e => setNewScript({ ...newScript, moduleSystem: e.target.value as any })}
                        className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                      >
                        <option value="CommonJS">CommonJS</option>
                        <option value="ESM">ESM (ECMAScript Modules)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Tipe Koneksi</label>
                      <select 
                        value={newScript.type}
                        onChange={e => setNewScript({ ...newScript, type: e.target.value as any })}
                        className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                      >
                        <option value="Baileys">Baileys WA Connection</option>
                        <option value="WhiskeySockets">WhiskeySockets Premium Connection</option>
                        <option value="Custom">Custom Code Script</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button 
                      type="button" 
                      onClick={() => setIsAddingScript(false)}
                      className="px-4 py-2 border border-white/10 text-gray-400 hover:bg-white/5 rounded-xl text-xs transition"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs transition"
                    >
                      Upload & Daftarkan Base
                    </button>
                  </div>
                </form>
              )}

              {/* Base scripts render table */}
              <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-white/5 uppercase tracking-wider font-mono text-[10px] text-gray-400 border-b border-white/5">
                    <tr>
                      <th className="p-4">Base Name</th>
                      <th className="p-4">Module System</th>
                      <th className="p-4">Connection API</th>
                      <th className="p-4">Version</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {baseScripts.map(bs => (
                      <tr key={bs.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-semibold text-white">{bs.name}</td>
                        <td className="p-4"><span className="px-2 py-0.5 bg-slate-800 text-cyan-400 rounded text-[10px] rank-label">{bs.moduleSystem}</span></td>
                        <td className="p-4 text-purple-400 font-mono">{bs.type}</td>
                        <td className="p-4 text-gray-400 font-mono">{bs.version}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteScript(bs.id)}
                            className="p-1.5 bg-white/5 border border-white/5 hover:border-red-500/20 hover:text-red-400 text-gray-400 rounded transition"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}


          {/* 4. KELOLA KODE DOWNLOAD */}
          {activeTab === 'codes' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-medium text-white">Kelola Kode Download (Coupon Records)</h2>
                <p className="text-xs text-gray-400">Kontrol daftar kode bot yang berhasil di-generate. Anda dapat mematikan kode download jika disalahgunakan.</p>
              </div>

              <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-white/5 uppercase tracking-wider font-mono text-[10px] text-gray-400 border-b border-white/5">
                    <tr>
                      <th className="p-4">Kode Script</th>
                      <th className="p-4">Nama Bot</th>
                      <th className="p-4">Creator / Owner</th>
                      <th className="p-4">Tanggal Generate</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {records.map(rec => (
                      <tr key={rec.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-mono font-bold text-yellow-400 tracking-wider">
                          {rec.id}
                        </td>
                        <td className="p-4 font-semibold text-white">{rec.scName}</td>
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span>{rec.ownerName}</span>
                            <span className="text-[10px] text-gray-400 font-mono">{rec.developerNumber}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-400 font-mono">
                          {new Date(rec.createdAt).toLocaleDateString('id-ID')}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${rec.status === 'Blocked' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                            {rec.status}
                          </span>
                        </td>
                        <td className="p-4 text-right flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleUpdateRecordStatus(rec.id, rec.status)}
                            className="p-1.5 px-3 bg-white/5 border border-white/5 hover:bg-amber-500/10 hover:text-amber-400 text-gray-400 rounded-lg text-xs font-semibold transition"
                            title="Block/Unblock"
                          >
                            {rec.status === 'Blocked' ? 'Buka Blokir' : 'Blokir'}
                          </button>
                          <button
                            onClick={() => handleDeleteRecord(rec.id)}
                            className="p-1.5 bg-white/5 border border-white/5 hover:border-red-500/20 hover:text-red-400 text-gray-400 rounded-lg transition"
                            title="Hapus Log"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {records.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-gray-500 italic">
                          Belum ada script bot yang di-generate.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )}


          {/* 5. KELOLA USER */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-medium text-white">Kelola Pengguna</h2>
                <p className="text-xs text-gray-400">Informasi identitas developer yang terekam pada system logging script generator.</p>
              </div>

              <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between text-xs border-b border-white/5 pb-3">
                  <span className="text-gray-400">Total User Terdaftar (by unique numbers)</span>
                  <span className="font-mono text-emerald-400">{stats.totalUser} Pengguna</span>
                </div>
                
                {/* Simulated list derived dynamically */}
                <div className="space-y-3">
                  {Array.from(new Set(records.map(r => r.developerNumber))).map((num, idx) => {
                    const userRecords = records.filter(r => r.developerNumber === num);
                    return (
                      <div key={num} className="p-4 bg-slate-950 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-purple-500/10 border border-purple-500/30 rounded-xl flex items-center justify-center text-purple-400 font-mono font-bold">
                            U{idx + 1}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-white font-mono">{num}</span>
                            <span className="text-xs text-gray-400">Membangun {userRecords.length} script bot</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-xs rounded-lg text-gray-300 font-medium transition border border-white/5">
                            Lihat Riwayat {userRecords.length} SC
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {records.length === 0 && (
                    <p className="text-xs text-gray-500 italic text-center py-4">Belum ada user terekam.</p>
                  )}
                </div>
              </div>

            </div>
          )}


          {/* 6. REQUEST FITUR LIST */}
          {activeTab === 'requests' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-medium text-white">Daftar Request Fitur User</h2>
                <p className="text-xs text-gray-400">Semua request fitur yang diajukan oleh user masuk kesini. Anda dapat menyetujui (Approve) untuk langsung menambahkannya ke fitur script generator.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {requests.map(req => (
                  <div key={req.id} className="p-5 bg-slate-900 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${req.priority === 'high' ? 'bg-red-500/20 text-red-400' : req.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'}`}>
                          Prioritas: {req.priority}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${req.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : req.status === 'rejected' ? 'bg-red-500/20 text-red-500' : 'bg-slate-800 text-gray-400'}`}>
                          Status: {req.status}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">ID: {req.id}</span>
                      </div>
                      <h4 className="text-base font-bold text-white font-display mt-1">{req.name}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">{req.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrinks-0 pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
                      {req.status === 'pending' ? (
                        <>
                          <button
                            onClick={() => handleUpdateRequestStatus(req.id, 'approved', req.name, req.description)}
                            className="flex items-center gap-1 py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition"
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            Setujui
                          </button>
                          <button
                            onClick={() => handleUpdateRequestStatus(req.id, 'rejected', req.name, req.description)}
                            className="flex items-center gap-1 py-2 px-3 bg-red-950/40 hover:bg-red-900/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-semibold uppercase tracking-wider transition"
                          >
                            <X className="w-3.5 h-3.5 shrink-0" />
                            Tolak
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-mono text-gray-500 uppercase">Sudah Diproses</span>
                      )}
                    </div>
                  </div>
                ))}
                {requests.length === 0 && (
                  <div className="p-10 text-center bg-slate-900 border border-white/5 rounded-2xl text-gray-500 italic">
                    Belum ada permintaan fitur baru dari pengguna.
                  </div>
                )}
              </div>

            </div>
          )}


          {/* 7. WEBSITE CONFIGURATION TAB */}
          {activeTab === 'settings' && (
            <form onSubmit={(e) => { e.preventDefault(); alert('Konfigurasi Pengaturan Website Berhasil Diperbarui!'); }} className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-medium text-white">Pengaturan Dashboard Frontend</h2>
                <p className="text-xs text-gray-400">Atur merk, tema neon utama, ticker promo banner, dan tautan sosial media.</p>
              </div>

              <div className="p-6 bg-slate-900 border border-white/5 rounded-2xl space-y-6">
                
                {/* Site naming parameters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider">Nama Website</label>
                    <input 
                      type="text"
                      value={settings.siteName}
                      onChange={e => onUpdateSettings({ ...settings, siteName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider">Logo Branded URL</label>
                    <input 
                      type="text"
                      value={settings.logoUrl}
                      onChange={e => onUpdateSettings({ ...settings, logoUrl: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 font-mono text-xs"
                    />
                  </div>
                </div>

                {/* Primary Theme Neon Palette */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Warna Tema Website (Neon Glow Style)</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, primaryTheme: 'neon-purple' })}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between ${settings.primaryTheme === 'neon-purple' ? 'border-purple-500 bg-purple-550/10 text-white shadow-[0_0_15px_rgba(168,85,247,0.25)]' : 'border-white/5 bg-slate-950 text-gray-400'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full" />
                        <span className="text-xs font-semibold">Purple Neon</span>
                      </div>
                      {settings.primaryTheme === 'neon-purple' && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, primaryTheme: 'neon-blue' })}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between ${settings.primaryTheme === 'neon-blue' ? 'border-cyan-500 bg-cyan-950/10 text-white shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'border-white/5 bg-slate-950 text-gray-400'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-cyan-400 rounded-full" />
                        <span className="text-xs font-semibold">Cyan Blue</span>
                      </div>
                      {settings.primaryTheme === 'neon-blue' && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, primaryTheme: 'neon-green' })}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between ${settings.primaryTheme === 'neon-green' ? 'border-emerald-500 bg-emerald-950/10 text-white shadow-[0_0_15px_rgba(16,185,129,0.25)]' : 'border-white/5 bg-slate-950 text-gray-400'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full" />
                        <span className="text-xs font-semibold">Radioactive Green</span>
                      </div>
                      {settings.primaryTheme === 'neon-green' && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, primaryTheme: 'dark-gold' })}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between ${settings.primaryTheme === 'dark-gold' ? 'border-amber-400 bg-amber-950/10 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]' : 'border-white/5 bg-slate-950 text-gray-400'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-400 rounded-full" />
                        <span className="text-xs font-semibold">Gold Obsidian</span>
                      </div>
                      {settings.primaryTheme === 'dark-gold' && <Check className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Banner Promo / Ticker Text */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Promo Banner Ticker Text</label>
                  <textarea 
                    value={settings.bannerText}
                    onChange={e => onUpdateSettings({ ...settings, bannerText: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 leading-relaxed font-sans"
                    placeholder="Tuliskan banner promosi berjalan..."
                  />
                </div>

                {/* Social media connections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider">Telegram Bot Link</label>
                    <input 
                      type="text"
                      value={settings.telegramBotUr}
                      onChange={e => onUpdateSettings({ ...settings, telegramBotUr: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider">Channel WhatsApp Link</label>
                    <input 
                      type="text"
                      value={settings.whatsappChannelUrl}
                      onChange={e => onUpdateSettings({ ...settings, whatsappChannelUrl: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                </div>

                {/* Layout Visual Effects */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Efek Visual Layout</label>
                  <div className="space-y-2.5">
                    <label className="flex items-center gap-3 text-xs text-gray-300">
                      <input 
                        type="checkbox"
                        checked={settings.effects.glassmorphism}
                        onChange={e => onUpdateSettings({ ...settings, effects: { ...settings.effects, glassmorphism: e.target.checked }})}
                        className="w-4 h-4 rounded border-white/10 bg-white/5 outline-none text-purple-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Gunakan Glassmorphism Premium (efek blur pada container latar)</span>
                    </label>

                    <label className="flex items-center gap-3 text-xs text-gray-300">
                      <input 
                        type="checkbox"
                        checked={settings.effects.neonGlow}
                        onChange={e => onUpdateSettings({ ...settings, effects: { ...settings.effects, neonGlow: e.target.checked }})}
                        className="w-4 h-4 rounded border-white/10 bg-white/5 outline-none text-purple-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Aktifkan Efek Pancaran Neon Glow pada tulisan utama & tombol aktif</span>
                    </label>

                    <label className="flex items-center gap-3 text-xs text-gray-300">
                      <input 
                        type="checkbox"
                        checked={settings.effects.particles}
                        onChange={e => onUpdateSettings({ ...settings, effects: { ...settings.effects, particles: e.target.checked }})}
                        className="w-4 h-4 rounded border-white/10 bg-white/5 outline-none text-purple-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Render Partikel Halus (latar belakang bintang cyber berpendar)</span>
                    </label>
                  </div>
                </div>

                {/* Submission save stats */}
                <div className="flex items-center justify-end pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/settings', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(settings)
                        });
                        if (res.ok) alert('Pengaturan tersimpan permanen!');
                      } catch (e) {
                        console.error(e);
                      }
                    }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${getThemeButtonClass()}`}
                  >
                    <Save className="w-4 h-4 shrink-0" />
                    Simpan Konfigurasi Settings
                  </button>
                </div>

              </div>
            </form>
          )}

          {/* 8. KELOLA SENSI FF TAB */}
          {activeTab === 'sensiff' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-display font-medium text-white flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-orange-400 animate-pulse" />
                  Kelola Sensitivitas & PIN Free Fire
                </h2>
                <p className="text-xs text-gray-400">
                  Konfigurasikan pin premium, aktifkan/matikan pembatasan generator, dan kelola rincian preset sensitivitas perangkat (HP) untuk user.
                </p>
              </div>

              {/* CORE PARAMETERS CARD */}
              <div className="p-6 bg-slate-900 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">🔐 Proteksi PIN & Limitasi</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">PIN Lisensi Premium VVIP Sensi</label>
                    <div className="relative flex items-center">
                      <input 
                        type={showAdminFfPin ? "text" : "password"}
                        value={settings.ffSensiPin || 'APIN99'}
                        onChange={e => onUpdateSettings({ ...settings, ffSensiPin: e.target.value })}
                        className="w-full pl-4 pr-10 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-yellow-400 text-sm focus:outline-none focus:border-yellow-500 font-mono font-bold tracking-widest"
                        placeholder="Contoh: APIN99"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminFfPin(!showAdminFfPin)}
                        className="absolute right-3 p-1 text-gray-400 hover:text-white transition-colors"
                        title={showAdminFfPin ? "Sembunyikan PIN" : "Tampilkan PIN"}
                      >
                        {showAdminFfPin ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-500">PIN ini harus dimasukkan pengguna untuk melompati batasan bypass limit create.</p>
                  </div>

                  <div className="flex flex-col justify-center">
                    <label className="flex items-center gap-3 text-sm text-gray-300 bg-slate-950/40 p-4 rounded-xl border border-white/5 hover:border-white/10 transition cursor-pointer select-none">
                      <input 
                        type="checkbox"
                        checked={settings.ffLockEnabled}
                        onChange={e => onUpdateSettings({ ...settings, ffLockEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-white/10 bg-white/5 outline-none text-purple-600 focus:ring-0 focus:ring-offset-0"
                      />
                      <div>
                        <span className="font-semibold text-white block text-xs">Aktifkan Pembatasan Limit (1x Create)</span>
                        <span className="text-[10px] text-gray-500 block">Jika aktif, pembuatan kedua akan terkunci dan meminta PIN Lisensi di atas.</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-3">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/settings', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(settings)
                        });
                        if (res.ok) alert('Pengaturan Proteksi PIN berhasil disimpan!');
                      } catch (e) {
                        console.error(e);
                      }
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${getThemeButtonClass()}`}
                  >
                    <Save className="w-3.5 h-3.5 shrink-0" />
                    Simpan Proteksi Sensi
                  </button>
                </div>
              </div>

              {/* LIST & ADD PRESETS SECTION */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">🎯 Daftar Preset Device HP Sensitivitas</h3>
                    <p className="text-xs text-gray-400 font-sans mt-0.5">Edit slider, DPI, dan modifikasi nilai preset bawaan secara langsung di bawah ini.</p>
                  </div>

                  <button
                    onClick={() => setIsAddingFfPreset(!isAddingFfPreset)}
                    className="flex items-center gap-1 py-1.5 px-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition"
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    {isAddingFfPreset ? 'Tutup Form' : 'Tambah Preset HP'}
                  </button>
                </div>

                {/* ADD PRESET FORM OVERLAY */}
                {isAddingFfPreset && (
                  <div className="p-5 bg-slate-900 border border-orange-500/30 rounded-2xl space-y-4">
                    <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest">Tambah Preset Model HP Baru</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-400 uppercase">Nama Model HP / Perangkat</label>
                        <input 
                          type="text"
                          placeholder="e.g. Realme GT Pro Max"
                          value={newFfPreset.deviceName || ''}
                          onChange={e => setNewFfPreset({ ...newFfPreset, deviceName: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-400 uppercase">Rekomendasi DPI (HP)</label>
                        <input 
                          type="number"
                          value={newFfPreset.suggestedDpi || 411}
                          onChange={e => setNewFfPreset({ ...newFfPreset, suggestedDpi: parseInt(e.target.value, 10) || 411 })}
                          className="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-gray-400 uppercase font-mono">Lihat Sekeliling (0-200)</label>
                        <input 
                          type="number" 
                          value={newFfPreset.lihatSekeliling || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, lihatSekeliling: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] text-gray-400 uppercase">Red Dot (0-200)</label>
                        <input 
                          type="number"
                          value={newFfPreset.redDotSight || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, redDotSight: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-2 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-gray-400 uppercase">2x Scope (0-200)</label>
                        <input 
                          type="number"
                          value={newFfPreset.scope2x || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, scope2x: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-2 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-gray-400 uppercase">4x Scope (0-200)</label>
                        <input 
                          type="number"
                          value={newFfPreset.scope4x || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, scope4x: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-2 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-gray-400 uppercase">Sniper Scope (0-200)</label>
                        <input 
                          type="number"
                          value={newFfPreset.sniperScope || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, sniperScope: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-2 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] text-gray-400 uppercase">Kamera Bebas (0-200)</label>
                        <input 
                          type="number"
                          value={newFfPreset.tombolKameraBebas || 100}
                          onChange={e => setNewFfPreset({ ...newFfPreset, tombolKameraBebas: parseInt(e.target.value, 10) || 100 })}
                          className="w-full px-2 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setIsAddingFfPreset(false)}
                        className="px-3 py-1.5 border border-white/10 hover:bg-white/5 text-gray-400 rounded-lg text-xs"
                      >
                        Batal
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          if (!newFfPreset.deviceName) {
                            alert('Tulis nama device HP baru Anda!');
                            return;
                          }
                          const finalPresetObj = {
                            ...newFfPreset,
                            id: `preset-${Date.now()}`
                          } as FreeFireDevicePreset;
                          onUpdateSettings({
                            ...settings,
                            ffPresets: [...(settings.ffPresets || []), finalPresetObj]
                          });
                          setIsAddingFfPreset(false);
                          setNewFfPreset({
                            deviceName: '',
                            lihatSekeliling: 100,
                            redDotSight: 100,
                            scope2x: 100,
                            scope4x: 100,
                            sniperScope: 100,
                            tombolKameraBebas: 100,
                            suggestedDpi: 411
                          });
                          alert('🔋 Preset HP berhasil ditambahkan ke draf! Jangan lupa klik simpan permanen di bawah.');
                        }}
                        className="px-4 py-1.5 bg-orange-600 text-white rounded-lg text-xs font-semibold"
                      >
                        Tambahkan Preset HP
                      </button>
                    </div>
                  </div>
                )}

                {/* EDITING INDIVIDUAL PRESET ITEMS LIST */}
                <div className="grid grid-cols-1 gap-4">
                  {(settings.ffPresets || []).map((preset, index) => (
                    <div key={preset.id} className="p-4 bg-slate-900 border border-white/5 rounded-xl space-y-3">
                      
                      <div className="flex items-center justify-between pb-2 border-b border-white/5">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 bg-slate-950 border border-white/10 rounded-full flex items-center justify-center text-[10px] font-mono text-gray-400">{index + 1}</span>
                          <input 
                            type="text"
                            value={preset.deviceName}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], deviceName: e.target.value };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="bg-transparent text-sm font-semibold text-white focus:outline-none focus:border-b focus:border-orange-500 max-w-sm"
                          />
                        </div>

                        {/* Delete preset action */}
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm('Hapus preset HP ini?')) {
                              const filtered = settings.ffPresets.filter(p => p.id !== preset.id);
                              onUpdateSettings({ ...settings, ffPresets: filtered });
                            }
                          }}
                          className="p-1 px-2.5 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-lg text-xs transition"
                          title="Hapus Preset HP"
                        >
                          Hapus
                        </button>
                      </div>

                      {/* Slider preset values spreadsheet inputs */}
                      <div className="grid grid-cols-3 sm:grid-cols-8 gap-2.5">
                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-500 uppercase block">DPI HP</span>
                          <input 
                            type="number"
                            value={preset.suggestedDpi}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], suggestedDpi: parseInt(e.target.value, 10) || 411 };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center col-span-1">
                          <span className="text-[8px] text-orange-400 uppercase block">L.Sekeliling</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.lihatSekeliling}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], lihatSekeliling: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-400 uppercase block">Red Dot</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.redDotSight}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], redDotSight: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-400 uppercase block">2x Scope</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.scope2x}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], scope2x: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-400 uppercase block">4x Scope</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.scope4x}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], scope4x: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-400 uppercase block">Sniper</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.sniperScope}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], sniperScope: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>

                        <div className="space-y-1 text-center">
                          <span className="text-[8px] text-gray-400 uppercase block">Kam.Bebas</span>
                          <input 
                            type="number"
                            min={0}
                            max={200}
                            value={preset.tombolKameraBebas}
                            onChange={e => {
                              const updated = [...settings.ffPresets];
                              updated[index] = { ...updated[index], tombolKameraBebas: Math.min(200, parseInt(e.target.value, 10) || 0) };
                              onUpdateSettings({ ...settings, ffPresets: updated });
                            }}
                            className="w-full py-1 text-center bg-slate-950 text-white rounded text-[11px] font-mono"
                          />
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

                {/* SIMPAN PERMANEN PRESET TRIGGER BUTTON */}
                <div className="p-4 bg-slate-900 border border-white/5 rounded-2xl flex items-center justify-between">
                  <span className="text-xs text-gray-400 italic">Disarankan menyimpan secara berkala saat mengubah atau menghapus banyak preset.</span>
                  
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/settings', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(settings)
                        });
                        if (res.ok) alert('Seluruh Preset Sensitivitas & DPI HP Berhasil Disimpan Permanen!');
                      } catch (e) {
                        console.error(e);
                      }
                    }}
                    className="flex items-center gap-1.5 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition"
                  >
                    <Save className="w-4 h-4 shrink-0" />
                    💾 SIMPAN GLOBAL PRESET SENSI FF
                  </button>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

    </div>
  );
}
