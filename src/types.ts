export interface FeatureItem {
  id: string;
  name: string;
  description: string;
  category: 'downloader' | 'ai' | 'menu' | 'group' | 'system' | 'other';
  enabled: boolean;
  requiredForZip?: boolean;
}

export interface FeatureRequest {
  id: string;
  name: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'approved' | 'rejected';
  userEmail?: string;
  createdAt: string;
}

export interface BaseScriptOption {
  id: string;
  name: string;
  version: string;
  moduleSystem: 'ESM' | 'CommonJS';
  type: 'Baileys' | 'WhiskeySockets' | 'Custom';
  enabled: boolean;
}

export interface ScriptConfig {
  scName: string;
  devNumber: string;
  prefix: string;
  ownerName: string;
  ownerNumber: string;
  baseScriptId: string;
  selectedFeatures: string[];
  logoFile?: string; // base64 string
}

export interface CreateRecord {
  id: string; // e.g. APIN-583729
  scName: string;
  developerNumber: string;
  prefix: string;
  ownerName: string;
  ownerNumber: string;
  baseScript: string;
  selectedFeatures: string[];
  createdAt: string;
  status: 'Ready Download' | 'Downloaded' | 'Blocked';
}

export interface FreeFireDevicePreset {
  id: string;
  deviceName: string;
  lihatSekeliling: number;
  redDotSight: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  tombolKameraBebas: number;
  suggestedDpi: number;
}

export interface AppSettings {
  siteName: string;
  logoUrl: string;
  primaryTheme: 'neon-blue' | 'neon-purple' | 'neon-green' | 'dark-gold';
  effects: {
    glassmorphism: boolean;
    neonGlow: boolean;
    particles: boolean;
  };
  bannerText: string;
  telegramBotUr: string;
  whatsappChannelUrl: string;
  ffSensiPin: string;
  ffLockEnabled: boolean;
  ffPresets: FreeFireDevicePreset[];
}

export interface DashboardStats {
  totalCreate: number;
  totalDownload: number;
  totalRequestFitur: number;
  totalUser: number;
}
