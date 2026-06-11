import React, { useState, useEffect, useRef } from 'react';
import { ScriptConfig, FeatureItem, BaseScriptOption, AppSettings, FeatureRequest } from '../types';
import { generateBotZip } from '../utils/zipGenerator';
import { 
  Zap, 
  User, 
  HelpCircle, 
  Sliders, 
  Terminal, 
  FolderDown, 
  Upload, 
  Check, 
  Search, 
  PlusCircle, 
  FileCheck, 
  Award,
  ChevronRight,
  Clipboard,
  Download,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  X
} from 'lucide-react';

interface CreateScriptFormProps {
  settings: AppSettings;
  onRefreshStats: () => void;
}

export default function CreateScriptForm({ settings, onRefreshStats }: CreateScriptFormProps) {
  // DB Inputs
  const [features, setFeatures] = useState<FeatureItem[]>([]);
  const [baseScripts, setBaseScripts] = useState<BaseScriptOption[]>([]);
  
  // Script config user inputs
  const [config, setConfig] = useState<ScriptConfig>({
    scName: 'APIN OFFICIAL WA BOT',
    devNumber: '6285812345678',
    prefix: '.',
    ownerName: 'Bang Admin Gacor',
    ownerNumber: '6285812345678',
    baseScriptId: 'baileys-md',
    selectedFeatures: ['auto-sticker', 'dl-tiktok', 'ai-chat', 'group-tools', 'welcome', 'premium-system']
  });

  // UI state controllers
  const [isFeatureModalOpen, setIsFeatureModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  
  // Custom request feature states
  const [isRequestFormOpen, setIsRequestFormOpen] = useState(false);
  const [requestFeature, setRequestFeature] = useState<Partial<FeatureRequest>>({
    name: '',
    description: '',
    priority: 'medium'
  });

  // Generation & Success States
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [completionRecord, setCompletionRecord] = useState<{ id: string; date: string; zipBlob: Blob } | null>(null);
  const [copyCodeSuccess, setCopyCodeSuccess] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'info'; text: string } | null>(null);

  // Drag and drop file ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchFeatures();
    fetchBaseScripts();
  }, []);

  const fetchFeatures = async () => {
    try {
      const res = await fetch('/api/features');
      if (res.ok) {
        const data = await res.json();
        // filter active only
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
        if (data.length > 0) {
          setConfig(prev => ({ ...prev, baseScriptId: data[0].id }));
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Convert uploaded image to Base64 to bundle into assets.
  const handleLogoUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('File harus berupa gambar (JPEG/PNG)!');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const b64 = e.target?.result as string;
      setLogoPreview(b64);
      setConfig(prev => ({ ...prev, logoFile: b64 }));
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleLogoUpload(e.dataTransfer.files[0]);
    }
  };

  // Submit dynamic request
  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestFeature.name || !requestFeature.description) return;
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestFeature)
      });
      if (res.ok) {
        setIsRequestFormOpen(false);
        setRequestFeature({ name: '', description: '', priority: 'medium' });
        showNotification('success', '💡 Request fitur berhasil dikirim ke database admin & antrean tunggu!');
        onRefreshStats();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const showNotification = (type: 'success' | 'info', text: string) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 5000);
  };

  // Checkbox toggle features
  const handleToggleFeature = (id: string) => {
    const isSelected = config.selectedFeatures.includes(id);
    if (isSelected) {
      setConfig(prev => ({
        ...prev,
        selectedFeatures: prev.selectedFeatures.filter(f => f !== id)
      }));
    } else {
      setConfig(prev => ({
        ...prev,
        selectedFeatures: [...prev.selectedFeatures, id]
      }));
    }
  };

  // Generate Script logic - Premium Simulation sequence
  const handleCreateScript = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setCompletionRecord(null);

    const steps = [
      'Memulai Compiler Core v1.4...',
      'Membaca setingan Base Script...',
      'Menyusun file package.json...',
      'Menginjeksi kredensial config.js Owner...',
      'Mengubah file indeks index.js...',
      'Memproses upload file assets/logo.jpg...',
      'Mengemas seluruh plugin folder berkas...',
      'Zipping script directory BOT-NAMA...',
      'Kompilasi selesai! Mempersiapkan ZIP...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 600)); // Deluxe loading transition
    }

    try {
      // Find selected base script specifications
      const selectedBase = baseScripts.find(b => b.id === config.baseScriptId) || { name: 'Baileys Multi-Device (MD)', moduleSystem: 'CommonJS' as const };
      
      // Call local API to add record log
      const res = await fetch('/api/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scName: config.scName,
          developerNumber: config.devNumber,
          prefix: config.prefix,
          ownerName: config.ownerName,
          ownerNumber: config.ownerNumber,
          baseScript: selectedBase.name,
          selectedFeatures: config.selectedFeatures
        })
      });

      if (res.ok) {
        const record = await res.json();
        
        // Generate actual download blob client-side
        const blob = await generateBotZip(config, selectedBase.moduleSystem);

        setCompletionRecord({
          id: record.id,
          date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
          zipBlob: blob
        });
        
        showNotification('success', `🎉 Script Bot "${config.scName}" Sukses Dibuat!`);
        onRefreshStats();
      }
    } catch (e) {
      console.error('Error compiling ZIP archive:', e);
      alert('Terjadi kesalahan memproses file ZIP template.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadZip = () => {
    if (!completionRecord) return;
    const url = URL.createObjectURL(completionRecord.zipBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BOT-${config.scName.replace(/\s+/g, '-').toUpperCase()}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Increment download status
    fetch(`/api/records/${completionRecord.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Downloaded' })
    }).then(() => onRefreshStats());
  };

  const handleCopyCode = () => {
    if (!completionRecord) return;
    navigator.clipboard.writeText(completionRecord.id);
    setCopyCodeSuccess(true);
    setTimeout(() => setCopyCodeSuccess(false), 2000);
  };

  // Categories helper
  const getCategories = () => {
    const categoriesSet = new Set(features.map(f => f.category));
    return ['all', ...Array.from(categoriesSet)];
  };

  // Filtered features list inside popup
  const filteredFeatures = features.filter(f => {
    if (!f.enabled) return false;
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          f.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || f.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Theme Accent colors
  const getThemeAccentClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'text-cyan-400 border-cyan-500 bg-cyan-950/10 shadow-[0_0_15px_rgba(6,182,212,0.15)]';
      case 'neon-green': return 'text-emerald-400 border-emerald-500 bg-emerald-950/10 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
      case 'dark-gold': return 'text-amber-400 border-amber-500 bg-amber-950/10 shadow-[0_0_15px_rgba(245,158,11,0.15)]';
      case 'neon-purple':
      default:
        return 'text-purple-400 border-purple-500 bg-purple-950/10 shadow-[0_0_15px_rgba(168,85,247,0.15)]';
    }
  };

  const getButtonBgClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'bg-cyan-500 hover:bg-cyan-600 shadow-[0_0_20px_rgba(6,182,212,0.45)] text-slate-950 font-bold';
      case 'neon-green': return 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.45)] text-slate-950 font-bold';
      case 'dark-gold': return 'bg-amber-500 hover:bg-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.45)] text-slate-950 font-bold';
      case 'neon-purple':
      default:
        return 'bg-purple-600 hover:bg-purple-700 shadow-[0_0_20px_rgba(168,85,247,0.45)] text-white font-semibold';
    }
  };

  const getBorderColorClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'focus:border-cyan-400';
      case 'neon-green': return 'focus:border-emerald-400';
      case 'dark-gold': return 'focus:border-amber-400';
      case 'neon-purple':
      default:
        return 'focus:border-purple-500';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 font-sans">
      
      {/* Toast notifications */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl border glass-panel shadow-2xl animate-bounce flex items-center gap-2 max-w-md">
          <FileCheck className="w-5 h-5 text-emerald-400" />
          <span className="text-xs text-white leading-tight font-medium">{notification.text}</span>
        </div>
      )}

      {/* FORM WRAPPER AREA */}
      {!completionRecord && !isGenerating && (
        <form onSubmit={handleCreateScript} className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 border border-white/5 shadow-[0_0_40px_rgba(0,0,0,0.6)]" id="form-generator-sc">
          
          <div className="border-b border-white/5 pb-4">
            <h3 className="text-lg font-display font-medium text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-purple-400 shrink-0" />
              FORMULIR PEMBUATAN SCRIPT
            </h3>
            <p className="text-xs text-gray-400">Atur parameter konfigurasi utama WhatsApp bot anda di bawah ini.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Hand general settings */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Nama Bot WhatsApp / SC</label>
                <input 
                  type="text"
                  value={config.scName}
                  onChange={e => setConfig({ ...config, scName: e.target.value })}
                  placeholder="Contoh: BOT-APINN-MD"
                  className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none ${getBorderColorClass()} transition-colors`}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Nomor HP Developer (Utama)</label>
                <input 
                  type="text"
                  value={config.devNumber}
                  onChange={e => setConfig({ ...config, devNumber: e.target.value })}
                  placeholder="Contoh: 6285812345678"
                  className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none ${getBorderColorClass()} transition-colors font-mono`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Prefix Command</label>
                  <input 
                    type="text"
                    value={config.prefix}
                    onChange={e => setConfig({ ...config, prefix: e.target.value })}
                    placeholder="Contoh: . atau ! atau /"
                    maxLength={3}
                    className={`text-center w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none ${getBorderColorClass()} transition-colors font-mono font-bold`}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Nama Owner Bot</label>
                  <input 
                    type="text"
                    value={config.ownerName}
                    onChange={e => setConfig({ ...config, ownerName: e.target.value })}
                    placeholder="Contoh: Apin Gacor"
                    className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none ${getBorderColorClass()} transition-colors`}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Nomor Handphone Owner</label>
                <input 
                  type="text"
                  value={config.ownerNumber}
                  onChange={e => setConfig({ ...config, ownerNumber: e.target.value })}
                  placeholder="Contoh: 6285812345678"
                  className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none ${getBorderColorClass()} transition-colors font-mono`}
                  required
                />
              </div>
            </div>

            {/* Right Hand: upload logo, select base script */}
            <div className="space-y-5 flex flex-col justify-between">
              
              {/* Drag Drop image logo uploader */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Logo Utama Bot (assets/logo.jpg)</label>
                <div 
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border border-dashed border-white/10 hover:border-purple-500/50 bg-white/5 hover:bg-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition relative overflow-hidden h-32 text-center"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={e => e.target.files && handleLogoUpload(e.target.files[0])}
                    className="hidden" 
                    accept="image/*"
                  />
                  {logoPreview ? (
                    <>
                      <img src={logoPreview} alt="Logo" className="absolute inset-0 w-full h-full object-cover opacity-25" />
                      <ImageIcon className="w-5 h-5 text-emerald-400 shrink-0 z-10 animate-pulse" />
                      <span className="text-xs text-emerald-400 font-semibold z-10">Gambar Logo Terpilih ✓</span>
                      <span className="text-[10px] text-gray-300 z-10 font-mono">Klik/Drop gambar baru untuk mengganti</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-gray-400 shrink-0" />
                      <span className="text-xs font-semibold text-gray-200">Drag & Drop Logo di sini</span>
                      <span className="text-[10px] text-gray-400">atau klik untuk menelusuri folder (JPG/PNG)</span>
                    </>
                  )}
                </div>
              </div>

              {/* Base Script database selector */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-display block">Pilih Base Script & Versi WA API</label>
                <div className="grid grid-cols-1 gap-2.5">
                  {baseScripts.map(bs => (
                    <label 
                      key={bs.id} 
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${config.baseScriptId === bs.id ? 'border-purple-500 bg-purple-500/10' : 'border-white/5 hover:border-white/10 bg-slate-900/40 hover:bg-slate-900/60'}`}
                    >
                      <input 
                        type="radio" 
                        name="baseScript"
                        value={bs.id}
                        checked={config.baseScriptId === bs.id}
                        onChange={() => setConfig({ ...config, baseScriptId: bs.id })}
                        className="hidden"
                      />
                      <div className="flex items-center gap-2.5">
                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${config.baseScriptId === bs.id ? 'border-purple-400 bg-purple-400' : 'border-gray-500 bg-transparent'}`}>
                          {config.baseScriptId === bs.id && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-white font-semibold">{bs.name}</span>
                          <span className="text-[10px] text-gray-400 font-mono leading-none mt-0.5">{bs.version} | Modul: {bs.moduleSystem}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-widest uppercase">
                        {bs.type === 'Baileys' ? 'BAILEYS' : 'SOCKETS'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* ACTIVE SELECTED FEATURES AREA */}
          <div className="p-5 bg-slate-950/60 rounded-2xl border border-white/5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider block leading-none">Modules System</span>
                <h4 className="text-sm font-semibold text-white mt-1">
                  Fitur Bot Terpilih ({config.selectedFeatures.length} Aktif)
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="btn-trigger-features"
                  onClick={() => setIsFeatureModalOpen(true)}
                  className="flex items-center gap-1 py-1.5 px-3 bg-white/5 hover:bg-white/10 text-xs font-semibold rounded-lg text-white border border-white/10 transition"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  Pilih Fitur / Ubah List
                </button>
                <button
                  type="button"
                  id="btn-trigger-request-fitur"
                  onClick={() => setIsRequestFormOpen(true)}
                  className="flex items-center gap-1 py-1.5 px-3.5 bg-purple-800/20 hover:bg-purple-800/40 text-xs font-semibold rounded-lg text-purple-300 border border-purple-500/20 transition-colors"
                >
                  + Request Fitur Baru
                </button>
              </div>
            </div>

            {/* Capsules preview bubble of selected features */}
            <div className="flex flex-wrap gap-1.5 pt-1.5 max-h-24 overflow-y-auto pr-2 no-scrollbar">
              {config.selectedFeatures.map(fid => {
                const f = features.find(item => item.id === fid);
                if (!f) return null;
                return (
                  <span key={fid} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/5 text-[10px] font-semibold text-gray-200 rounded-lg">
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                    {f.name}
                  </span>
                )
              })}
              {config.selectedFeatures.length === 0 && (
                <div className="text-xs text-gray-500 italic p-1">⚠️ Belum ada fitur script terinstal. Bot Anda hanya akan memiliki command menu kosong. Silakan buka pemilih fitur!</div>
              )}
            </div>
          </div>

          {/* COMPILER GENERATE SUBMIT BUTTON */}
          <div className="pt-2">
            <button
              type="submit"
              id="btn-create-script"
              className={`w-full py-4 rounded-xl text-sm font-display tracking-widest uppercase transition flex items-center justify-center gap-2 ${getButtonBgClass()}`}
            >
              <Zap className="w-4 h-4 shrink-0 animate-bounce" />
              CREATE SCRIPT & BUILD ZIP ARCHIVE
            </button>
          </div>

        </form>
      )}


      {/* PREMIUM CYBER LOADER BLOCK */}
      {isGenerating && (
        <div className="glass-panel rounded-3xl p-8 border border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.15)] flex flex-col items-center justify-center text-center space-y-6 animate-pulse">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-2 border-purple-500/20 border-t-purple-500 border-r-purple-500 animate-spin flex items-center justify-center" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 bg-purple-550/10 text-purple-400 rounded-full border border-purple-500/20 text-[10px] font-mono tracking-widest uppercase animate-pulse">
              HOST COMPILER NODE LIVE
            </span>
            <h3 className="text-xl font-display font-bold text-white tracking-tight uppercase">
              Proses Pembuatan Script Bot...
            </h3>
            <p className="text-sm font-mono text-emerald-400 h-5 max-w-sm mt-3 mx-auto">
              {generationStep}
            </p>
          </div>

          <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-full p-1 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-purple-600 via-cyan-400 to-emerald-400 rounded-full animate-pulse w-4/5" />
          </div>

          <span className="text-[10px] text-gray-500 font-mono">APIN OFFICIAL - SILAI COMPILER AGENT v1.4</span>
        </div>
      )}


      {/* COMPLETED SUCCESS ZIP DOWNLOAD AREA */}
      {completionRecord && (
        <div className="glass-panel rounded-3xl p-8 border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.155)] space-y-6 animate-float" id="output-completion-sc">
          
          <div className="text-center space-y-1.5 border-b border-white/5 pb-4">
            <div className="inline-flex p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 mb-2">
              <Check className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-xl font-display font-bold text-white tracking-wider uppercase leading-none">
              CONGRATULATIONS! ZIP COMPILED SUCCESSFUL
            </h3>
            <p className="text-xs text-gray-400">Arsip kode sumber WhatsApp bot sudah siap diunduh secara offline.</p>
          </div>

          {/* Plaintext Box styled as requested */}
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-5 text-left font-mono text-xs text-emerald-400 shadow-[inset_0_0_15px_rgba(0,0,0,0.8)] relative">
            <span className="absolute top-3 right-3 text-[9px] text-gray-500 uppercase tracking-widest">Compiler Outputs</span>
            <pre className="whitespace-pre-wrap select-text leading-relaxed p-0 m-0 text-[11px] md:text-sm">
{`=========================
SCRIPT BERHASIL DIBUAT
=========================

Kode Script :
`}
<span className="text-white bg-slate-800 px-3 py-1 rounded border border-white/10 font-bold tracking-widest select-all">{completionRecord.id}</span>
{`

Tanggal :
${completionRecord.date}

Status :
Ready Download`}
            </pre>
          </div>

          {/* Interactive download action triggers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleDownloadZip}
              id="btn-download-zip"
              className="flex items-center justify-center gap-2.5 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold tracking-widest uppercase rounded-2xl transition shadow-[0_0_20px_rgba(16,185,129,0.3)] text-xs md:text-sm"
            >
              <Download className="w-5 h-5" />
              Download ZIP Berkas Bot
            </button>

            <button
              onClick={handleCopyCode}
              id="btn-copy-code"
              className={`flex items-center justify-center gap-2.5 py-4 px-6 border ${copyCodeSuccess ? 'border-emerald-500 text-emerald-400 bg-emerald-950/10' : 'border-white/10 text-gray-200 hover:bg-white/5'} font-bold tracking-widest uppercase rounded-2xl transition text-xs md:text-sm`}
            >
              <Clipboard className="w-5 h-5" />
              {copyCodeSuccess ? 'Copied to Clipboard!' : 'Copy Script Code'}
            </button>
          </div>

          <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between text-[10px] text-gray-500 font-mono gap-3">
            <span>FILE NAME: BOT-${config.scName.replace(/\s+/g, '-').toUpperCase()}.zip</span>
            <button 
              onClick={() => setCompletionRecord(null)}
              className="text-purple-400 hover:underline font-semibold text-xs tracking-wider"
            >
              ← CREATE ANOTHER SCRIPT
            </button>
          </div>

        </div>
      )}


      {/* ----------------- MODAL POPUP: SELECT FITUR ----------------- */}
      {isFeatureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-3xl rounded-3xl glass-panel border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)] max-h-[85vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-white/5 shrink-0 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-display font-medium text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-purple-400" />
                  MODUL & FITUR SCRIPT TEMPLATES
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">Aktifkan modul fungsi yang diinginkan oleh pengguna.</p>
              </div>
              <button 
                onClick={() => setIsFeatureModalOpen(false)}
                id="btn-close-feature-modal"
                className="p-1 px-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-gray-300 font-mono text-xs rounded-xl transition"
              >
                Simpan
              </button>
            </div>

            {/* Filter Search Controllers */}
            <div className="px-6 py-3 border-b border-white/5 shrink-0 flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/40">
              {/* Category selector caps */}
              <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none max-w-md no-scrollbar">
                {getCategories().map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-sans font-semibold uppercase tracking-wider shrink-0 transition-colors ${activeCategory === cat ? 'bg-purple-650 bg-purple-500 text-white' : 'bg-white/5 text-gray-400 hover:text-gray-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Text query input */}
              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 text-gray-500 absolute left-3 top-2.5" />
                <input 
                  type="text"
                  placeholder="Cari fitur..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 bg-slate-950 border border-white/5 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {/* Active Checkboxes checklist area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              
              <div className="flex items-center justify-between text-xs text-gray-400 border-b border-white/5 pb-2">
                <span>Daftar Modul ({filteredFeatures.length} terfilter)</span>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setConfig(prev => ({ ...prev, selectedFeatures: features.filter(f => f.enabled).map(f => f.id) }))}
                    className="text-purple-400 hover:underline hover:text-purple-300 font-semibold"
                  >
                    Pilih Semua
                  </button>
                  <button 
                    type="button"
                    onClick={() => setConfig(prev => ({ ...prev, selectedFeatures: [] }))}
                    className="text-gray-400 hover:underline hover:text-gray-200 font-semibold"
                  >
                    Kosongkan Pilihan
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFeatures.map(item => {
                  const isChecked = config.selectedFeatures.includes(item.id);
                  return (
                    <label 
                      key={item.id}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-colors ${isChecked ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/5 hover:border-white/10 bg-white/5'}`}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleFeature(item.id)}
                        className="hidden"
                      />
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${isChecked ? 'border-purple-400 bg-purple-400 text-black' : 'border-white/20 bg-transparent'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs text-white font-semibold leading-tight flex items-center gap-2">
                          {item.name}
                          {item.category === 'ai' && <span className="text-[8px] bg-cyan-500/10 text-cyan-400 font-mono px-1 rounded uppercase">AI</span>}
                          {item.category === 'downloader' && <span className="text-[8px] bg-indigo-500/10 text-indigo-400 font-mono px-1 rounded uppercase font-bold">LINK</span>}
                        </span>
                        <p className="text-[10px] text-gray-400 leading-relaxed font-sans line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
                {filteredFeatures.length === 0 && (
                  <div className="col-span-2 text-center py-10 text-gray-500 italic max-w-sm mx-auto">
                    Tidak menemukan fitur matching. Klik "+ Request Fitur Baru" jika ingin memintakan template baru!
                  </div>
                )}
              </div>

            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-white/5 shrink-0 flex items-center justify-between bg-slate-950">
              <span className="text-[10px] text-purple-400 font-mono">
                {config.selectedFeatures.length} FITUR PIPELINE DISETUJUI
              </span>
              <button
                type="button"
                onClick={() => setIsFeatureModalOpen(false)}
                className={`py-2 px-5 rounded-xl text-xs font-semibold ${getButtonBgClass()}`}
              >
                Terapkan & Update SC
              </button>
            </div>

          </div>
        </div>
      )}


      {/* ----------------- MODAL POPUP: REQUEST FITUR ----------------- */}
      {isRequestFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            
            <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-sm font-display font-bold uppercase tracking-wider text-white">
                Request Fitur Baru ke Admin
              </h3>
              <button 
                onClick={() => setIsRequestFormOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequest} className="p-6 space-y-4" id="form-user-request">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest block font-display">Nama Fitur</label>
                <input 
                  type="text"
                  placeholder="Contoh: Downloader Threads Video"
                  value={requestFeature.name}
                  onChange={e => setRequestFeature({ ...requestFeature, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest block font-display">Penjelasan Deskripsi</label>
                <textarea 
                  placeholder="Terangkan fungsi input user, link commands, dan hasil respon yang diinginkan dalam bot..."
                  value={requestFeature.description}
                  onChange={e => setRequestFeature({ ...requestFeature, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 leading-relaxed font-sans"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest block font-display">Prioritas Penting</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setRequestFeature({ ...requestFeature, priority: p })}
                      className={`py-2 rounded-xl text-[10px] font-mono tracking-wider uppercase border font-bold transition-colors ${requestFeature.priority === p ? 'bg-purple-600/20 text-purple-400 border-purple-500' : 'bg-slate-900 text-gray-400 border-transparent hover:border-white/5'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold tracking-wider uppercase transition mt-6"
              >
                Kirim Permintaan Ke Antrean Admin
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
