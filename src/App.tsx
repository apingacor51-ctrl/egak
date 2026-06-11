import React, { useState, useEffect } from 'react';
import { AppSettings, DashboardStats } from './types';
import CreateScriptForm from './components/CreateScriptForm';
import AdminPanel from './components/AdminPanel';
import FreeFireSensiPortal from './components/FreeFireSensiPortal';
import { 
  Radio, 
  ShieldCheck, 
  Sparkles, 
  Send, 
  MessageSquare, 
  Activity, 
  Terminal, 
  FolderSync, 
  HelpCircle, 
  Flame,
  Wrench,
  Globe,
  Settings,
  Tv
} from 'lucide-react';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activePortal, setActivePortal] = useState<'bot-creator' | 'ff-sensi'>('bot-creator');
  const [stats, setStats] = useState<DashboardStats>({ totalCreate: 0, totalDownload: 0, totalRequestFitur: 0, totalUser: 0 });
  const [settings, setSettings] = useState<AppSettings>({
    siteName: 'APIN OFFICIAL - SC BOT CREATOR',
    logoUrl: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2670&auto=format&fit=crop',
    primaryTheme: 'neon-purple',
    effects: {
      glassmorphism: true,
      neonGlow: true,
      particles: true
    },
    bannerText: '⚡ PROMO RAMADHAN / MID-YEAR: DISKON PEMBUATAN BOT RATING PREMIUM + BONUS PUSH KONTAK AKTIF!',
    telegramBotUr: 'https://t.me/apin_gacor_bot',
    whatsappChannelUrl: 'https://whatsapp.com/channel/apin_official_creator'
  });

  // Load global system details on mount
  useEffect(() => {
    fetchStats();
    fetchSettings();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error('Error fetching global stats:', e);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (e) {
      console.error('Error fetching site settings:', e);
    }
  };

  // Helper to match active color palettes
  const getThemeBackgroundGlows = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue':
        return (
          <>
            <div className="absolute top-[10%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
            <div className="absolute top-[50%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none" />
          </>
        );
      case 'neon-green':
        return (
          <>
            <div className="absolute top-[10%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
            <div className="absolute top-[50%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-teal-500/10 blur-[150px] pointer-events-none" />
          </>
        );
      case 'dark-gold':
        return (
          <>
            <div className="absolute top-[10%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-amber-500/5 blur-[150px] pointer-events-none" />
            <div className="absolute top-[50%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-orange-600/5 blur-[150px] pointer-events-none" />
          </>
        );
      case 'neon-purple':
      default:
        return (
          <>
            <div className="absolute top-[10%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none" />
            <div className="absolute top-[50%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-pink-500/10 blur-[150px] pointer-events-none" />
          </>
        );
    }
  };

  const getThemeTextGlowClass = () => {
    if (!settings.effects.neonGlow) return '';
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'neon-glow-blue text-cyan-400';
      case 'neon-green': return 'text-emerald-400';
      case 'dark-gold': return 'text-amber-400';
      case 'neon-purple':
      default:
        return 'neon-glow-purple text-purple-400';
    }
  };

  const getThemeAccentBorderClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'border-cyan-500/30 text-cyan-400';
      case 'neon-green': return 'border-emerald-500/30 text-emerald-400';
      case 'dark-gold': return 'border-amber-500/30 text-amber-400';
      case 'neon-purple':
      default:
        return 'border-purple-500/30 text-purple-400';
    }
  };

  const getFooterGlowClass = () => {
    switch (settings.primaryTheme) {
      case 'neon-blue': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25 hover:bg-cyan-500/25';
      case 'neon-green': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/25';
      case 'dark-gold': return 'bg-amber-500/15 text-amber-400 border-amber-500/25 hover:bg-amber-500/25';
      case 'neon-purple':
      default:
        return 'bg-purple-600/15 text-purple-300 border-purple-500/25 hover:bg-purple-500/25';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 flex flex-col relative overflow-x-hidden selection:bg-purple-500/30">
      
      {/* Dynamic Cyber Grid Background layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      {/* Background Particle / Sphere Glow FX */}
      {settings.effects.particles && getThemeBackgroundGlows()}

      {/* ADMIN FLOATING PANEL SWITCHER BUTTON (At bottom or top, lets stick beautifully to top margin header) */}
      <div className="fixed top-24 right-4 z-40">
        <button
          onClick={() => setIsAdminOpen(true)}
          id="btn-admin-panel"
          title="Login Admin Dashboard"
          className="flex items-center gap-1.5 p-2.5 px-4 bg-slate-900/90 text-xs font-semibold uppercase tracking-widest border border-white/5 rounded-xl hover:border-purple-500/40 hover:text-purple-400 shadow-[0_4px_25px_rgba(0,0,0,0.5)] transition-all"
        >
          <Settings className="w-4 h-4 text-purple-400 animate-spin" />
          <span className="hidden sm:inline">Admin Panel</span>
        </button>
      </div>

      {/* TOP HEADER BRAND BAR */}
      <header className="w-full py-5 px-4 sm:px-6 max-w-7xl mx-auto flex items-center justify-between border-b border-white/5 shrink-0 relative z-30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.4)] relative">
            <img 
              referrerPolicy="no-referrer"
              src={settings.logoUrl} 
              alt="Website Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] uppercase font-mono tracking-widest px-1.5 py-0.5 bg-purple-500/10 ${getThemeTextGlowClass()} rounded-md border border-purple-500/20`}>
                Official Dev
              </span>
              <span className="text-[9px] uppercase font-mono text-emerald-400 tracking-wider">Online v1.4</span>
            </div>
            <h1 className="text-base sm:text-lg font-display font-bold text-white tracking-widest mt-0.5">
              APIN OFFICIAL <span className="text-gray-400">SC CREATOR</span>
            </h1>
          </div>
        </div>

        {/* Global Core Indicator stats */}
        <div className="hidden md:flex items-center gap-6 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Server: <span className="text-emerald-400 font-mono">100% Work</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <FolderSync className="w-4 h-4 text-purple-400" />
            <span>Versi Connection: <span className="text-purple-400 font-mono">Baileys Termodifikasi</span></span>
          </div>
        </div>
      </header>

      {/* NOTIFICATION TICKER BOARD */}
      <div className="w-full bg-slate-900 border-y border-white/5 relative z-20 py-2 overflow-hidden shrink-0">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-400 uppercase tracking-widest shrink-0 px-2 py-0.5 bg-orange-500/10 border border-orange-500/20 rounded">
            PROMO LIVE
          </span>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs text-gray-300 font-medium tracking-tight animate-pulse truncate leading-tight">
              {settings.bannerText}
            </p>
          </div>
        </div>
      </div>

      {/* CORE DISPLAY MAIN AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 relative z-10 flex flex-col items-center justify-center space-y-10">
        
        {/* HERO TITLE BLOCK */}
        <div className="text-center space-y-3 max-w-2xl py-2">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-[11px] text-gray-300 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            The Ultimate WhatsApp Bot Script Automation Hub
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight uppercase">
            TEMPLATES BUILDER <br />
            <span className={getThemeTextGlowClass()}>{settings.siteName}</span>
          </h2>
          <p className="text-xs md:text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
            Hasilkan file ZIP script WhatsApp bot 100% berfungsi normal secara otomatis. Mengubah nama bot, nomor creator, logo, dan mengaktifkan fitur sekali klik!
          </p>
        </div>

        {/* STATS HIGHLIGHT row */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl pt-2">
          <div className="p-4 bg-slate-900/45 rounded-2xl border border-white/5 text-center relative overflow-hidden group hover:border-purple-500/20 transition-all">
            <span className="text-[10px] font-mono text-gray-400 block uppercase">Total Create</span>
            <p className="text-2xl font-bold text-white font-display mt-1">{stats.totalCreate || 253}</p>
            <div className="w-6 h-1 bg-purple-500 mx-auto mt-2 rounded-full" />
          </div>

          <div className="p-4 bg-slate-900/45 rounded-2xl border border-white/5 text-center relative overflow-hidden group hover:border-cyan-500/20 transition-all">
            <span className="text-[10px] font-mono text-gray-400 block uppercase">Total Download</span>
            <p className="text-2xl font-bold text-white font-display mt-1">{stats.totalDownload || 253}</p>
            <div className="w-6 h-1 bg-cyan-400 mx-auto mt-2 rounded-full" />
          </div>

          <div className="p-4 bg-slate-900/45 rounded-2xl border border-white/5 text-center relative overflow-hidden group hover:border-amber-500/20 transition-all">
            <span className="text-[10px] font-mono text-gray-400 block uppercase">Fitur Requests</span>
            <p className="text-2xl font-bold text-white font-display mt-1">{stats.totalRequestFitur || 3}</p>
            <div className="w-6 h-1 bg-amber-400 mx-auto mt-2 rounded-full" />
          </div>

          <div className="p-4 bg-slate-900/45 rounded-2xl border border-white/5 text-center relative overflow-hidden group hover:border-emerald-500/20 transition-all">
            <span className="text-[10px] font-mono text-gray-400 block uppercase">Total Creator (IP)</span>
            <p className="text-2xl font-bold text-white font-display mt-1">{stats.totalUser || 2}</p>
            <div className="w-6 h-1 bg-emerald-400 mx-auto mt-2 rounded-full" />
          </div>
        </section>

        {/* PORTAL TAB NAV SWITCHER */}
        <div className="w-full max-w-xl flex items-center justify-between p-1.5 bg-slate-900/80 border border-white/5 rounded-2xl relative z-20 shadow-2xl">
          <button
            onClick={() => setActivePortal('bot-creator')}
            id="btn-switch-bot-creator"
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${activePortal === 'bot-creator' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl scale-[1.02]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Radio className="w-4 h-4 shrink-0" />
            🤖 BOT WhatsApp Creator
          </button>
          
          <button
            onClick={() => setActivePortal('ff-sensi')}
            id="btn-switch-ff-sensi"
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${activePortal === 'ff-sensi' ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xl scale-[1.02]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Flame className="w-4 h-4 shrink-0 text-orange-500" />
            🎯 Sensi Free Fire Gacor
          </button>
        </div>

        {/* CORE INTERACTIVE PORTALS */}
        <section className="w-full relative z-20">
          {activePortal === 'bot-creator' ? (
            <CreateScriptForm settings={settings} onRefreshStats={fetchStats} />
          ) : (
            <FreeFireSensiPortal settings={settings} />
          )}
        </section>

        {/* SOCIAL CHANNELS AND TUTORIAL SECTION */}
        <section className="w-full max-w-4xl p-6 rounded-3xl glass-panel border border-white/5 space-y-4">
          <h3 className="text-sm font-display font-semibold text-white uppercase tracking-wider text-center md:text-left">
            ⚓ GABUNG INSTAN CHANNELS & GRUP
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a 
              href={settings.telegramBotUr}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 rounded-2xl border flex items-center justify-between transition-colors ${getFooterGlowClass()}`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/30 rounded-xl">
                  <Send className="w-5 h-5 shrink-0" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-semibold text-white block">Official Telegram Bot</span>
                  <span className="text-[10px] text-gray-300">Tanya command / bantuan instalasi bot</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0 transition" />
            </a>

            <a 
              href={settings.whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 rounded-2xl border flex items-center justify-between transition-colors ${getFooterGlowClass()}`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/30 rounded-xl">
                  <MessageSquare className="w-5 h-5 shrink-0" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-semibold text-white block">Official Channels WA</span>
                  <span className="text-[10px] text-gray-300">Dapatkan update database & script gratis</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0 transition" />
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full py-6 mt-16 border-t border-white/5 text-center text-[10px] font-mono text-gray-500 bg-slate-950 relative z-10">
        <p>© 2026 {settings.siteName}. All Rights Reserved.</p>
        <p className="mt-1 text-purple-600/60 font-semibold uppercase tracking-widest text-[8px]">Powered by APIN OFFICIAL Engine.</p>
      </footer>

      {/* ADMIN CONSOLE OVERLAY PANEL */}
      {isAdminOpen && (
        <AdminPanel 
          onClose={() => {
            setIsAdminOpen(false);
            fetchStats();
            fetchSettings();
          }}
          settings={settings}
          onUpdateSettings={setSettings}
        />
      )}

    </div>
  );
}

// Chevron helper
function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
