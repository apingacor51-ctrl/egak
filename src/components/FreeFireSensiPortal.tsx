import React, { useState, useEffect } from 'react';
import { AppSettings, FreeFireDevicePreset } from '../types';
import { 
  Sliders, 
  Smartphone, 
  Sparkles, 
  Lock, 
  Unlock, 
  KeyRound, 
  Check, 
  AlertTriangle,
  RefreshCw,
  Eye,
  EyeOff,
  Settings,
  Flame,
  Volume2,
  Tv,
  Gamepad2,
  Info,
  ChevronRight,
  UserCheck
} from 'lucide-react';

interface FreeFireSensiPortalProps {
  settings: AppSettings;
}

export default function FreeFireSensiPortal({ settings }: FreeFireSensiPortalProps) {
  // Free Fire Simulation Tab Controls
  const [activeMenuTab, setActiveMenuTab] = useState<'sensitivitas' | 'dalam_match' | 'hud' | 'kontrol' | 'informasi' | 'autopickup' | 'getaran'>('sensitivitas');
  
  // Generator form controls
  const [selectedDevice, setSelectedDevice] = useState<string>('custom');
  const [customDeviceName, setCustomDeviceName] = useState<string>('');
  const [deviceDpi, setDeviceDpi] = useState<number>(411);
  const [gameplayMode, setGameplayMode] = useState<'headshot' | 'onetap' | 'sniper' | 'normal'>('headshot');
  const [gameVersion, setGameVersion] = useState<'original' | 'max'>('original');

  // Custom sensitivity values matching Free Fire screenshot (0 to 200 scale)
  const [lihatSekeliling, setLihatSekeliling] = useState<number>(100);
  const [redDotSight, setRedDotSight] = useState<number>(100);
  const [scope2x, setScope2x] = useState<number>(100);
  const [scope4x, setScope4x] = useState<number>(100);
  const [sniperScope, setSniperScope] = useState<number>(100);
  const [tombolKameraBebas, setTombolKameraBebas] = useState<number>(100);

  // Lock status and local tracking states
  const [isVipUnlocked, setIsVipUnlocked] = useState<boolean>(false);
  const [createdCount, setCreatedCount] = useState<number>(0);
  const [hasGeneratedResult, setHasGeneratedResult] = useState<boolean>(false);
  
  // Custom pin validation triggers
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [pinSuccessMsg, setPinSuccessMsg] = useState<string>('');
  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [showFfPinInput, setShowFfPinInput] = useState<boolean>(false);

  // Load persistence configurations from localStorage
  useEffect(() => {
    const savedCount = localStorage.getItem('ff_sens_created_count');
    const vipUnlocked = localStorage.getItem('ff_sens_vip_unlocked');
    const savedResult = localStorage.getItem('ff_sens_saved_result');
    
    if (savedCount) setCreatedCount(parseInt(savedCount, 10));
    if (vipUnlocked === 'true') setIsVipUnlocked(true);
    if (savedResult) {
      try {
        const parsed = JSON.parse(savedResult);
        setLihatSekeliling(parsed.lihatSekeliling);
        setRedDotSight(parsed.redDotSight);
        setScope2x(parsed.scope2x);
        setScope4x(parsed.scope4x);
        setSniperScope(parsed.sniperScope);
        setTombolKameraBebas(parsed.tombolKameraBebas);
        setDeviceDpi(parsed.deviceDpi || 411);
        setSelectedDevice(parsed.selectedDevice || 'custom');
        setGameplayMode(parsed.gameplayMode || 'headshot');
        setHasGeneratedResult(true);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Update slider selections instantly to match Selected Device Preset
  const handleDeviceChange = (presetId: string) => {
    setSelectedDevice(presetId);
    if (presetId === 'custom') {
      return;
    }
    const preset = settings.ffPresets.find(p => p.id === presetId);
    if (preset) {
      setLihatSekeliling(preset.lihatSekeliling);
      setRedDotSight(preset.redDotSight);
      setScope2x(preset.scope2x);
      setScope4x(preset.scope4x);
      setSniperScope(preset.sniperScope);
      setTombolKameraBebas(preset.tombolKameraBebas);
      setDeviceDpi(preset.suggestedDpi);
    }
  };

  // Submit the Free Fire Sensitivity generator form
  const handleGenerateSensi = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if limits are hit (Not unlocked, and createdCount >= 1)
    if (settings.ffLockEnabled && !isVipUnlocked && createdCount >= 1) {
      setPinError('');
      setShowPinModal(true);
      return;
    }

    // Determine the baseline variables depending on device DPI, game mode, etc.
    let baseLihat = lihatSekeliling;
    let baseRed = redDotSight;
    let base2x = scope2x;
    let base4x = scope4x;
    let baseSniper = sniperScope;
    let baseBebas = tombolKameraBebas;

    // Apply multiplier based on choice of game mode
    if (selectedDevice === 'custom') {
      // Calculate custom simulated optimal headshot formulas based on HP DPI input
      const multiplier = gameplayMode === 'headshot' ? 1.05 : gameplayMode === 'onetap' ? 1.15 : gameplayMode === 'sniper' ? 0.85 : 1.0;
      baseLihat = Math.min(200, Math.round((140 + (deviceDpi % 100) * 0.3) * multiplier));
      baseRed = Math.min(200, Math.round((110 + (deviceDpi % 100) * 0.2) * multiplier));
      base2x = Math.min(200, Math.round((120 + (deviceDpi % 50) * 0.4) * multiplier));
      base4x = Math.min(200, Math.round((105 + (deviceDpi % 40) * 0.3) * multiplier));
      baseSniper = Math.min(200, Math.round((130 + (deviceDpi % 200) * 0.15) * multiplier));
      baseBebas = Math.min(200, Math.round((40 + (deviceDpi % 50) * 0.1) * multiplier));
    } else {
      // Small adjustment variable formulas for Mode
      const preset = settings.ffPresets.find(p => p.id === selectedDevice);
      if (preset) {
        let modifier = 0;
        if (gameplayMode === 'onetap') modifier = 8;
        if (gameplayMode === 'headshot') modifier = 4;
        if (gameplayMode === 'sniper') modifier = -10;
        
        baseLihat = Math.min(200, preset.lihatSekeliling + modifier);
        baseRed = Math.min(200, preset.redDotSight + modifier);
        base2x = Math.min(200, preset.scope2x + modifier);
        base4x = Math.min(200, preset.scope4x + (modifier > 0 ? modifier - 2 : modifier));
        baseSniper = Math.min(200, preset.sniperScope + (modifier < 0 ? modifier : 2));
        baseBebas = Math.min(200, preset.tombolKameraBebas + Math.round(modifier / 2));
      }
    }

    // Save final selected/generated state parameters
    setLihatSekeliling(baseLihat);
    setRedDotSight(baseRed);
    setScope2x(base2x);
    setScope4x(base4x);
    setSniperScope(baseSniper);
    setTombolKameraBebas(baseBebas);
    setHasGeneratedResult(true);

    // Track creation count
    const nextCount = createdCount + 1;
    setCreatedCount(nextCount);
    localStorage.setItem('ff_sens_created_count', nextCount.toString());

    // Save generated results local recovery
    const resultObj = {
      lihatSekeliling: baseLihat,
      redDotSight: baseRed,
      scope2x: base2x,
      scope4x: base4x,
      sniperScope: baseSniper,
      tombolKameraBebas: baseBebas,
      deviceDpi,
      selectedDevice,
      gameplayMode
    };
    localStorage.setItem('ff_sens_saved_result', JSON.stringify(resultObj));
    alert('🔥 Sensitivitas VVIP Auto Headshot Berhasil Dihasilkan!');
  };

  // Process the Premium VIP Pin unlocking validation
  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim().toUpperCase() === settings.ffSensiPin.toUpperCase()) {
      setIsVipUnlocked(true);
      localStorage.setItem('ff_sens_vip_unlocked', 'true');
      setPinSuccessMsg('🎉 LISENSI PREMIUM VALID! Lock bypass berhasil dibuka. Anda sekarang dapat generate tanpa batas dengan Formula VVIP VIP Gacor.');
      setPinError('');
      setTimeout(() => {
        setShowPinModal(false);
        setPinSuccessMsg('');
        setPinInput('');
      }, 2000);
    } else {
      setPinError('PIN Lisensi Salah! Pastikan memasukkan PIN yang benar dari Admin.');
      setPinSuccessMsg('');
    }
  };

  // Developer Reset Logs triggerer
  const handleResetCreatedLog = () => {
    localStorage.removeItem('ff_sens_created_count');
    localStorage.removeItem('ff_sens_vip_unlocked');
    localStorage.removeItem('ff_sens_saved_result');
    setCreatedCount(0);
    setIsVipUnlocked(false);
    setHasGeneratedResult(false);
    setLihatSekeliling(100);
    setRedDotSight(100);
    setScope2x(100);
    setScope4x(100);
    setSniperScope(100);
    setTombolKameraBebas(100);
    alert('Log Pembuatan Sensitivitas Free Fire Berhasil Direset! (Mode Uji Coba)');
  };

  // Helper adjustment buttons (+ / - values)
  const adjustVal = (setter: any, val: number, isAdd: boolean) => {
    setter((prev: number) => {
      let next = isAdd ? prev + 1 : prev - 1;
      if (next < 0) next = 0;
      if (next > 200) next = 200;
      return next;
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 bg-slate-900/90 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
      
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-500/5 blur-[80px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-600/5 blur-[80px] pointer-events-none rounded-full" />
      
      {/* HEADER ROW OF PORTAL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5 mb-6">
        <div>
          <span className="flex items-center gap-1.5 text-xs text-yellow-400 font-mono font-bold uppercase tracking-widest">
            <Flame className="w-4 h-4 text-orange-500 animate-pulse animate-bounce" />
            FREE FIRE SENSITIVITY VVIP SYSTEM
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight uppercase mt-1">
            Portal Sensitivitas Gacor FF
          </h2>
          <p className="text-xs text-gray-400 font-sans mt-0.5">
            Buat kombinasi sensitivitas sekali ketuk, disesuaikan dengan DPI HP & mode menembak Anda.
          </p>
        </div>

        {/* Counter & VIP limits status indicators */}
        <div className="flex items-center gap-3 self-start md:self-center">
          <div className="px-3 py-1.5 bg-slate-950 rounded-xl border border-white/5 text-center">
            <span className="text-[9px] text-gray-400 block uppercase font-mono font-bold">Terpakai (Gratis)</span>
            <span className="text-xs font-bold text-white font-mono">{createdCount} / 1 Kali</span>
          </div>

          {isVipUnlocked ? (
            <div className="px-3 py-1.5 bg-emerald-500/15 border border-emerald-500/30 rounded-xl flex items-center gap-1.5 text-emerald-400">
              <Unlock className="w-3.5 h-3.5 shrink-0 animate-bounce" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Status: VVIP</span>
            </div>
          ) : (
            <button
              onClick={() => {
                setPinError('');
                setPinInput('');
                setShowPinModal(true);
              }}
              className="px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 hover:border-yellow-500/50 text-yellow-400 rounded-xl flex items-center gap-1.5 transition text-xs font-bold uppercase font-mono tracking-wider"
            >
              <Lock className="w-3.5 h-3.5 shrink-0" />
              Unlock Premium VIP
            </button>
          )}

          {/* Quick test Reset Button for testing */}
          <button 
            onClick={handleResetCreatedLog}
            className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl border border-white/5 transition"
            title="Reset Limit Sensi (Mode Tes Admin)"
          >
            <RefreshCw className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* RENDER DUAL ZONE GRID: Generator Inputs vs Free Fire In-Game Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: CONTROLLER FORMULAS (4 cols or 5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 bg-slate-950/80 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5">
              <Gamepad2 className="w-4 h-4 text-cyan-400" />
              Pengaturan Karakteristik HP
            </h3>

            <form onSubmit={handleGenerateSensi} className="space-y-4">
              {/* Presets dropdown selector */}
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Model HP (Preset Device)</label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                  <select
                    value={selectedDevice}
                    onChange={e => handleDeviceChange(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-yellow-500"
                  >
                    <option value="custom">-- Custom HP (Tulis Sendiri DPI) --</option>
                    {settings.ffPresets.map(preset => (
                      <option key={preset.id} value={preset.id}>
                        {preset.deviceName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Custom specs inputs shown only for custom devices */}
              {selectedDevice === 'custom' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Spesifikasi Merek HP</label>
                    <input 
                      type="text"
                      placeholder="e.g. Realme C3"
                      value={customDeviceName}
                      onChange={e => setCustomDeviceName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-yellow-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block">Lebar Lebar DPI ({deviceDpi} DPI)</label>
                    <input 
                      type="number"
                      min={300}
                      max={1200}
                      placeholder="e.g. 411"
                      value={deviceDpi}
                      onChange={e => setDeviceDpi(parseInt(e.target.value, 10) || 411)}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-yellow-500"
                    />
                  </div>
                </div>
              )}

              {/* Sensitivity styles / combat styles */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Gaya Main & Formula Tembak</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGameplayMode('headshot')}
                    className={`p-2.5 rounded-xl border text-center transition ${gameplayMode === 'headshot' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-slate-900 border-white/5 text-gray-400 hover:text-white'}`}
                  >
                    <span className="text-xs font-bold block">Auto Headshot</span>
                    <span className="text-[9px] text-gray-500">Membidik kepala otomatis</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGameplayMode('onetap')}
                    className={`p-2.5 rounded-xl border text-center transition ${gameplayMode === 'onetap' ? 'bg-red-500/10 border-red-500 text-red-400' : 'bg-slate-900 border-white/5 text-gray-400 hover:text-white'}`}
                  >
                    <span className="text-xs font-bold block">One Tap Shot</span>
                    <span className="text-[9px] text-gray-500">Direct drag headshot licin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGameplayMode('sniper')}
                    className={`p-2.5 rounded-xl border text-center transition ${gameplayMode === 'sniper' ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-white/5 text-gray-400 hover:text-white'}`}
                  >
                    <span className="text-xs font-bold block">Sniper Force</span>
                    <span className="text-[9px] text-gray-500">Kontrol Scope AWM berat</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGameplayMode('normal')}
                    className={`p-2.5 rounded-xl border text-center transition ${gameplayMode === 'normal' ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-slate-900 border-white/5 text-gray-400 hover:text-white'}`}
                  >
                    <span className="text-xs font-bold block">Balanced</span>
                    <span className="text-[9px] text-gray-500">Normal sensitivitas stabil</span>
                  </button>
                </div>
              </div>

              {/* Game version original or max */}
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Versi Server Game</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGameVersion('original')}
                    className={`p-2 rounded-xl text-xs font-semibold uppercase tracking-wider border text-center transition ${gameVersion === 'original' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400 font-bold' : 'bg-slate-900 border-white/5 text-gray-400'}`}
                  >
                    Free Fire Original
                  </button>
                  <button
                    type="button"
                    onClick={() => setGameVersion('max')}
                    className={`p-2 rounded-xl text-xs font-semibold uppercase tracking-wider border text-center transition ${gameVersion === 'max' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400 font-bold' : 'bg-slate-900 border-white/5 text-gray-400'}`}
                  >
                    Free Fire MAX
                  </button>
                </div>
              </div>

              {/* Generate button */}
              <button
                type="submit"
                className="w-full py-3 mt-2 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-slate-950 font-display font-extrabold text-xs sm:text-sm uppercase tracking-widest rounded-xl hover:scale-[1.01] hover:brightness-110 shadow-[0_0_20px_rgba(249,115,22,0.3)] transition All"
              >
                🔥 GENERATE SENSITIVITAS GACOR v1.4
              </button>
            </form>
          </div>

          {/* Tutorial / DPI Instruction card based on generator */}
          {hasGeneratedResult && (
            <div className="p-4 bg-slate-950/70 border border-orange-500/20 rounded-2xl space-y-3 font-sans">
              <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                <Info className="w-4 h-4 shrink-0 text-orange-400" />
                DPI HP & Cara Pemasangan Gacor
              </h4>
              <div className="text-xs text-gray-300 space-y-1.5 leading-relaxed font-mono">
                <p>1. Aktifkan Opsi Pengembang HP Anda.</p>
                <p>2. Set Lebar Minimum HP ke: <span className="text-yellow-400 font-bold underline bg-yellow-400/10 px-1 rounded">{selectedDevice === 'custom' ? deviceDpi : (settings.ffPresets.find(p => p.id === selectedDevice)?.suggestedDpi || 411)} DPI</span>.</p>
                <p>3. Atur kecepatan penunjuk (Pointer Speed) ke <span className="text-cyan-400">75% (Fast)</span>.</p>
                <p>4. Buka Game Free Fire, salin visual settingan slider sebelah kanan sekarang.</p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: HIGH-QUALITY FREE FIRE IN-GAME STYLE PORTAL PREVIEW (7 cols) */}
        <div className="lg:col-span-7 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 to-slate-950 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
          
          {/* HEADER BAR FREE FIRE GAME SCREEN STYLE */}
          <div className="w-full px-4 py-2 bg-slate-900 border-b border-white/10 flex items-center justify-between text-white select-none shrink-0 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">SYS_FF: IN_GAME_PRESET</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[11px] font-bold tracking-wider text-yellow-400 uppercase font-display">PENGATURAN</span>
              <span className="text-slate-500 text-xs hover:text-white cursor-not-allowed">✖</span>
            </div>
          </div>

          {/* DETAILED INTERACTIVE IN-GAME SCREEN CANVAS */}
          <div className="w-full aspect-[16/9] md:aspect-auto md:h-[460px] flex overflow-hidden relative">
            
            {/* Left navigation inside the game screen container */}
            <div className="w-[110px] sm:w-[130px] border-r border-white/5 bg-slate-955 flex flex-col justify-start shrink-0 z-10">
              
              {/* Top sub category groups */}
              <div className="py-2.5 border-b border-white/5 text-center bg-slate-950/40 select-none">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-gray-500 block font-mono">TAMPILAN</span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-gray-500 block font-mono mt-1">SUARA</span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-gray-500 block font-mono mt-1">REKAMAN</span>
              </div>

              {/* Interactive In-Game Settings menu buttons */}
              <div className="space-y-0.5 pt-1">
                
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('dalam_match')}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'dalam_match' ? 'bg-yellow-500 font-extrabold text-slate-950 shadow-md border-r-4 border-yellow-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Dalam Match
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenuTab('hud')}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'hud' ? 'bg-yellow-500 font-extrabold text-slate-950 shadow-md border-r-4 border-yellow-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  HUD
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenuTab('kontrol')}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'kontrol' ? 'bg-yellow-500 font-extrabold text-slate-950 shadow-md border-r-4 border-yellow-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Kontrol
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMenuTab('informasi')}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'informasi' ? 'bg-yellow-500 font-extrabold text-slate-950 shadow-md border-r-4 border-yellow-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Informasi
                </button>

                {/* SENSITIVITAS (This is the highlighted active tab matching screenshot) */}
                <button
                  type="button"
                  onClick={() => setActiveMenuTab('sensitivitas')}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-widest transition-all block ${activeMenuTab === 'sensitivitas' ? 'bg-white font-extrabold text-slate-950 shadow-md border-r-4 border-yellow-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Sensitivitas
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveMenuTab('autopickup');
                    alert('Buka fitru lengkap dengan upgrade bot generator Anda!');
                  }}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'autopickup' ? 'bg-yellow-500 font-extrabold text-slate-950' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Auto Pickup
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveMenuTab('getaran');
                    alert('Melacak getaran recoil khusus HP VIP.');
                  }}
                  className={`w-full py-2.5 text-left pl-3 text-[10px] uppercase font-bold tracking-wider transition-all block ${activeMenuTab === 'getaran' ? 'bg-yellow-500 font-extrabold text-slate-950' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                >
                  Getaran
                </button>
              </div>

              {/* Lobby logout game aesthetics panel */}
              <div className="mt-auto p-2 border-t border-white/5 bg-slate-950/40 shrink-0">
                <button
                  type="button"
                  disabled
                  className="w-full py-1 bg-white/5 text-[8px] sm:text-[9px] uppercase tracking-wider text-red-400 rounded hover:bg-red-500/10 cursor-not-allowed select-none transition"
                >
                  Keluar Ke Lobby
                </button>
              </div>
            </div>

            {/* Right main workspace display inside the game view */}
            <div className="flex-1 p-2 sm:p-4 md:p-6 overflow-y-auto space-y-4 select-none relative bg-slate-950/40 backdrop-blur-sm">
              
              {/* Background watermark room preview */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-color-dodge">
                <img 
                  referrerPolicy="no-referrer"
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop" 
                  alt="Game Room Backdrop" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 1. ALTLERNATIVE PRESET LABELS (IF SENSITIVITAS IS NOT HIGH-LIGHTED SETTINGS) */}
              {activeMenuTab !== 'sensitivitas' && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 relative z-10">
                  <Flame className="w-10 h-10 text-yellow-500 animate-pulse" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Fitur Menu Game {activeMenuTab}</h4>
                  <p className="text-xs text-gray-400 max-w-xs leading-relaxed font-sans">
                    Menu ini disimulasikan sesuai menu asli Free Fire. Silakan klik tab <span className="text-yellow-400 font-bold underline font-mono">SENSITIVITAS</span> sebelah kiri untuk menghasilkan formula gacor headshot Anda!
                  </p>
                </div>
              )}

              {/* 2. THE MAIN FULLY FUNCTIONAL SENSITIVITAS TAB CANVAS (MATCHES SCREENSHOT SPECIFIC CARDS) */}
              {activeMenuTab === 'sensitivitas' && (
                <div className="space-y-4 relative z-10">
                  
                  {/* Title of setting tab */}
                  <div className="flex items-center justify-between pb-1.5 border-b border-white/5">
                    <div className="flex items-center gap-1.5 text-xs text-white font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-3.5 bg-yellow-400 rounded-sm" />
                      SENSITIVITAS
                    </div>
                    {/* Default selector dropdown on right of game settings matching screenshot */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-gray-500 font-mono">DEFAULT</span>
                      <select disabled className="bg-slate-900 border border-white/10 text-gray-400 text-[10px] uppercase font-mono px-1 rounded-sm focus:outline-none cursor-not-allowed">
                        <option>SELECT</option>
                      </select>
                    </div>
                  </div>

                  {/* HIGHLY-REALISTIC SLIDER LIST */}
                  <div className="space-y-3.5 pt-1.5 pr-2">
                    
                    {/* LIHAT SEKELILING SLIDER */}
                    <div id="row-lihat-sekeliling" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">Lihat Sekeliling</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{lihatSekeliling}</span>
                        {/* Minus button */}
                        <button type="button" onClick={() => adjustVal(setLihatSekeliling, lihatSekeliling, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        {/* Range slider tracks */}
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (lihatSekeliling / 200) * 100)}%` }}
                          />
                        </div>
                        {/* Plus button */}
                        <button type="button" onClick={() => adjustVal(setLihatSekeliling, lihatSekeliling, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                    {/* RED DOT SIGHT SLIDER */}
                    <div id="row-red-dot" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">Red Dot Sight</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{redDotSight}</span>
                        <button type="button" onClick={() => adjustVal(setRedDotSight, redDotSight, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (redDotSight / 200) * 100)}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => adjustVal(setRedDotSight, redDotSight, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                    {/* 2X SCOPE SLIDER */}
                    <div id="row-scope-2x" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">2x Scope</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{scope2x}</span>
                        <button type="button" onClick={() => adjustVal(setScope2x, scope2x, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (scope2x / 200) * 100)}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => adjustVal(setScope2x, scope2x, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                    {/* 4X SCOPE SLIDER */}
                    <div id="row-scope-4x" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">4x Scope</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{scope4x}</span>
                        <button type="button" onClick={() => adjustVal(setScope4x, scope4x, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (scope4x / 200) * 100)}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => adjustVal(setScope4x, scope4x, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                    {/* SNIPER SCOPE SLIDER */}
                    <div id="row-sniper-scope" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">Sniper Scope</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{sniperScope}</span>
                        <button type="button" onClick={() => adjustVal(setSniperScope, sniperScope, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (sniperScope / 200) * 100)}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => adjustVal(setSniperScope, sniperScope, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                    {/* TOMBOL KAMERA BEBAS SLIDER */}
                    <div id="row-kamera-bebas" className="grid grid-cols-12 gap-2 items-center">
                      <span className="col-span-4 text-[10px] sm:text-xs text-gray-200 truncate font-semibold uppercase">Tombol Kamera Bebas</span>
                      <div className="col-span-8 flex items-center gap-2.5">
                        <span className="text-[10px] sm:text-xs font-bold text-white tracking-tight w-2.5 shrink-0 font-mono text-right">{tombolKameraBebas}</span>
                        <button type="button" onClick={() => adjustVal(setTombolKameraBebas, tombolKameraBebas, false)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">-</button>
                        <div className="flex-1 h-2 bg-slate-900 rounded-full relative overflow-hidden group">
                          <div 
                            className="h-full bg-yellow-400 rounded-full relative transition-[width] duration-150" 
                            style={{ width: `${Math.min(100, (tombolKameraBebas / 200) * 100)}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => adjustVal(setTombolKameraBebas, tombolKameraBebas, true)} className="w-[18px] h-[18px] bg-slate-800 border border-white/10 hover:bg-slate-700 flex items-center justify-center text-xs text-white rounded shrink-0">+</button>
                      </div>
                    </div>

                  </div>

                  {/* Footnote of rotational tracking */}
                  <p className="text-[9px] sm:text-[10px] font-sans text-yellow-500/80 italic pt-2 border-t border-white/5">
                    Sensitivitas dari rotasi kamera & pergeseran bidikan (APIN OFFICIAL Custom Engine v1.4)
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>

      {/* POPUP OVERLAY MODAL FOR ENTERING PREMIUM LISCENSE PIN CODES */}
      {showPinModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl transition-all">
          <div className="w-full max-w-md p-6 bg-slate-900 rounded-2xl border border-yellow-500/30 shadow-[0_0_50px_rgba(245,158,11,0.2)]">
            
            <div className="flex justify-end -mt-2 -mr-2">
              <button 
                onClick={() => setShowPinModal(false)}
                className="p-1 px-3 text-xs border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition"
              >
                Batal
              </button>
            </div>

            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex p-3 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 mx-auto">
                <Lock className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-lg font-display font-extrabold text-white uppercase tracking-tight">
                🔒 Limit Pembuatan Habis!
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed max-w-sm mx-auto">
                Anda hanya memiliki jatah pembuatan gratis sebanyak <span className="text-yellow-400 font-bold underline font-mono">1 kali</span>. Sila masukkan PIN Premium VVIP untuk membuka pembuatan sensitivitas tanpa batas.
              </p>
            </div>

            <form onSubmit={handleVerifyPin} className="space-y-4" id="form-vip-sensi-pin">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">PIN Lisensi Premium</label>
                <div className="relative flex items-center">
                  <KeyRound className="w-4 h-4 text-gray-500 absolute left-3.5 pointer-events-none" />
                  <input 
                    type={showFfPinInput ? "text" : "password"}
                    required
                    placeholder="Masukkan PIN Premium Anda"
                    value={pinInput}
                    onChange={e => setPinInput(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-slate-950 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-yellow-500 font-mono text-center tracking-widest"
                  />
                  <button
                    type="button"
                    onClick={() => setShowFfPinInput(!showFfPinInput)}
                    className="absolute right-3 p-1 text-gray-400 hover:text-white transition-colors"
                    title={showFfPinInput ? "Sembunyikan PIN" : "Tampilkan PIN"}
                  >
                    {showFfPinInput ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {pinError && (
                <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-1.5 text-xs text-red-400">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{pinError}</span>
                </div>
              )}

              {pinSuccessMsg && (
                <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-1.5 text-xs text-emerald-400 animate-pulse">
                  <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{pinSuccessMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold uppercase tracking-widest rounded-xl text-xs transition-colors shadow-lg"
              >
                MASUKKAN LISENSI SENSITIVITAS
              </button>
            </form>

            <div className="pt-4 mt-6 border-t border-white/5 text-center">
              <p className="text-[10px] font-mono text-cyan-400">
                💡 TIPS ADMIN: PIN default diatur oleh administrator pada Panel Admin.
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
