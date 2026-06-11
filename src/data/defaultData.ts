import { FeatureItem, BaseScriptOption, AppSettings, CreateRecord, FeatureRequest } from '../types';

export const INITIAL_FEATURES: FeatureItem[] = [
  { id: 'auto-sticker', name: 'Auto Sticker', description: 'Automatically converts received images/videos into WhatsApp sticker packs.', category: 'system', enabled: true },
  { id: 'dl-tiktok', name: 'Downloader TikTok', description: 'Fetches and downloads WhatsApp-friendly TikTok videos without watermark.', category: 'downloader', enabled: true },
  { id: 'dl-instagram', name: 'Downloader Instagram', description: 'Download Instagram photos, videos, & reels directly via URL queries.', category: 'downloader', enabled: true },
  { id: 'dl-youtube', name: 'Downloader YouTube', description: 'Converts and downloads YouTube videos into MP3 or MP4 formats.', category: 'downloader', enabled: true },
  { id: 'ai-chat', name: 'AI Chat', description: 'Advanced contextual AI chat using Gemini API algorithms for responses.', category: 'ai', enabled: true },
  { id: 'openai', name: 'OpenAI (GPT-4)', description: 'Direct access to OpenAI models within chats utilizing personalized API keys.', category: 'ai', enabled: true },
  { id: 'menu-anime', name: 'Menu Anime', description: 'Generate custom anime illustrations, character lookups, and trace sources.', category: 'menu', enabled: true },
  { id: 'menu-game', name: 'Menu Game', description: 'Fun interactive text-based RPG mini-games, trivia, and coin rewards.', category: 'menu', enabled: true },
  { id: 'group-tools', name: 'Group Tools', description: 'Admin helper tools: kick, add, promote, demote, group-settings locks.', category: 'group', enabled: true },
  { id: 'owner-menu', name: 'Owner Menu', description: 'VIP exclusive scripts: block lists, broadcast channels, restart command, eval actions.', category: 'system', enabled: true },
  { id: 'broadcast', name: 'Broadcast', description: 'Sends structured, formatted messages to all active personal/group chats.', category: 'system', enabled: true },
  { id: 'anti-link', name: 'Anti Link', description: 'Detects external URL links and automatically kicks non-admin offenders.', category: 'group', enabled: true },
  { id: 'anti-spam', name: 'Anti Spam', description: 'Limits command rate to protect the bot against API spam overloads.', category: 'system', enabled: true },
  { id: 'welcome', name: 'Welcome Message', description: 'Custom text greeting and profile picture rendering for joining members.', category: 'group', enabled: true },
  { id: 'leveling', name: 'Leveling & XP', description: 'XP points for activity, generating automatic leveling status banners.', category: 'system', enabled: true },
  { id: 'store', name: 'Store Integration', description: 'Customizable merchandise/item listings with auto transaction managers.', category: 'other', enabled: true },
  { id: 'panel-menu', name: 'Panel Menu', description: 'Integrated panel controls to monitor server hardware and RAM metrics.', category: 'other', enabled: true },
  { id: 'payment-menu', name: 'Payment Menu', description: 'Renders dynamic QRIS and virtual payment menus for premium services.', category: 'other', enabled: true },
  { id: 'push-kontak', name: 'Push Kontak', description: 'Broadcast lists and direct targeted messages to group members safely.', category: 'group', enabled: true },
  { id: 'jadibot', name: 'Jadibot System', description: 'Allows other numbers to pair session codes and run sub-bots simultaneously.', category: 'system', enabled: true },
  { id: 'premium-system', name: 'Premium System', description: 'Token credits and expire control for VIP access to specific functions.', category: 'system', enabled: true },
  { id: 'auto-react', name: 'Auto React', description: 'Replies with contextual reactions (emojis) depending on custom text matching.', category: 'other', enabled: true },
  { id: 'auto-read', name: 'Auto Read', description: 'Forces the bot to always mark all incoming direct messages as read.', category: 'system', enabled: true },
  { id: 'auto-typing', name: 'Auto Typing', description: 'Simulates active "Typing..." state when calculating command outcomes.', category: 'system', enabled: true }
];

export const INITIAL_BASE_SCRIPTS: BaseScriptOption[] = [
  { id: 'baileys-md', name: 'Baileys Multi-Device (MD)', version: 'v6.6.0', moduleSystem: 'CommonJS', type: 'Baileys', enabled: true },
  { id: 'whiskey-sockets', name: 'WhiskeySockets (High Edge)', version: 'v1.4.2', moduleSystem: 'ESM', type: 'WhiskeySockets', enabled: true }
];

export const INITIAL_SETTINGS: AppSettings = {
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
  whatsappChannelUrl: 'https://whatsapp.com/channel/apin_official_creator',
  ffSensiPin: 'APIN99',
  ffLockEnabled: true,
  ffPresets: [
    {
      id: 'poco-x3',
      deviceName: 'Xiaomi Poco X3 (Sesuai Gambar)',
      lihatSekeliling: 176,
      redDotSight: 128,
      scope2x: 135,
      scope4x: 113,
      sniperScope: 165,
      tombolKameraBebas: 44,
      suggestedDpi: 392
    },
    {
      id: 'iphone-14-pro',
      deviceName: 'iPhone 13/14/15 Pro Max (Super Gacor)',
      lihatSekeliling: 195,
      redDotSight: 175,
      scope2x: 180,
      scope4x: 160,
      sniperScope: 190,
      tombolKameraBebas: 65,
      suggestedDpi: 120
    },
    {
      id: 'samsung-a54',
      deviceName: 'Samsung Galaxy A Series (Auto Headshot)',
      lihatSekeliling: 185,
      redDotSight: 140,
      scope2x: 145,
      scope4x: 120,
      sniperScope: 170,
      tombolKameraBebas: 50,
      suggestedDpi: 411
    },
    {
      id: 'oppo-reno-8',
      deviceName: 'Oppo Reno Series (Licin & Stabil)',
      lihatSekeliling: 170,
      redDotSight: 130,
      scope2x: 140,
      scope4x: 115,
      sniperScope: 155,
      tombolKameraBebas: 45,
      suggestedDpi: 400
    },
    {
      id: 'vivo-y21',
      deviceName: 'Vivo V/Y Series (One Tap No Miss)',
      lihatSekeliling: 165,
      redDotSight: 120,
      scope2x: 130,
      scope4x: 110,
      sniperScope: 150,
      tombolKameraBebas: 40,
      suggestedDpi: 380
    }
  ]
};

export const INITIAL_RECORDS: CreateRecord[] = [
  {
    id: 'APIN-583729',
    scName: 'Apinn Botzz v5',
    developerNumber: '6285812345678',
    prefix: '.',
    ownerName: 'Apin Gacor',
    ownerNumber: '6285812345678',
    baseScript: 'Baileys Multi-Device (MD)',
    selectedFeatures: ['auto-sticker', 'dl-tiktok', 'ai-chat', 'group-tools', 'welcome', 'premium-system'],
    createdAt: '2026-06-10T12:00:00Z',
    status: 'Ready Download'
  },
  {
    id: 'APIN-124958',
    scName: 'MegaGacor Bot MD',
    developerNumber: '628122334455',
    prefix: '!',
    ownerName: 'Bang Admin',
    ownerNumber: '628122334455',
    baseScript: 'WhiskeySockets (High Edge)',
    selectedFeatures: ['dl-tiktok', 'dl-youtube', 'openai', 'payment-menu', 'anti-link', 'auto-read'],
    createdAt: '2026-06-10T14:45:00Z',
    status: 'Ready Download'
  }
];

export const INITIAL_REQUESTS: FeatureRequest[] = [
  { id: '1', name: 'Auto Download CapCut', description: 'CapCut template URL video downloader without watermark.', priority: 'medium', status: 'pending', createdAt: '2026-06-11T02:30:00Z' },
  { id: '2', name: 'Gemini Voice Synthesis', description: 'Allow AI Chat to reply using Realistic Text-to-Speech audio voicenotes.', priority: 'high', status: 'pending', createdAt: '2026-06-11T05:15:00Z' },
  { id: '3', name: 'Multi-Language DB Selector', description: 'Choose Indonesian, English or Spanish as default chatbot system language.', priority: 'low', status: 'approved', createdAt: '2026-06-09T08:00:00Z' }
];

// Content Generator templates for the WhatsApp code base script ZIP
export const generateConfigJs = (scName: string, devNumber: string, prefix: string, ownerName: string, ownerNumber: string, selectedFeatures: string[]) => {
  return `/**
 * APIN OFFICIAL - SC BOT CREATOR GENERATED CONFIG
 * Bot Name: ${scName}
 * Created At: ${new Date().toLocaleDateString('id-ID')}
 */

global.owner = ["${ownerNumber}"]
global.developer = "${devNumber}"
global.ownerName = "${ownerName}"
global.botName = "${scName}"
global.prefix = "${prefix}"

// Feature Toggles Injected via Creator Form
global.features = {
  ${selectedFeatures.map(f => `"${f}": true`).join(',\n  ')}
}

// Global Message Declarations
global.mess = {
  success: '🚀 Berhasil, kak!',
  admin: '🔑 Fitur ini hanya dapat digunakan oleh Admin Grup!',
  botAdmin: '⚠️ Bot harus menjadi Admin Grup terlebih dahulu untuk mengakses ini.',
  owner: '👑 Fitur Khusus Owner Developer Bot!',
  group: '👥 Fitur hanya bisa digunakan dalam obrolan Grup.',
  private: '🔒 Fitur hanya bisa digunakan dalam obrolan Private Chat.',
  wait: '⏳ Mohon tunggu sebentar, permintaan Anda sedang diproses...',
  error: '❌ Terjadi kesalahan pada server bot.'
}

// Export config settings
module.exports = {
  ownerName: global.ownerName,
  botName: global.botName,
  prefix: global.prefix,
  features: global.features
};
`;
};

export const generateIndexJs = (scName: string, moduleSystem: string, selectedFeatures: string[]) => {
  const isEsm = moduleSystem === 'ESM';
  const header = `/**
 * APIN OFFICIAL SC BOT CREATOR TEMPLATE - ${scName}
 * Code compile structure: ${moduleSystem} Format
 */`;

  if (isEsm) {
    return `${header}
import { createConnection, useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import pino from 'pino';
import path from 'path';
import fs from 'fs';
import { Boom } from '@hapi/boom';
import config from './config.js';

// Initialize session folder
const sessionPath = './session';
if (!fs.existsSync(sessionPath)) {
  fs.mkdirSync(sessionPath);
}

console.log("\\x1b[35m%s\\x1b[0m", "[SYSTEM] Menghubungkan ke Bot: " + config.botName);

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
  
  const sock = createConnection({
    logger: pino({ level: 'silent' }),
    printQRInTerminal: true,
    auth: state,
    browser: [config.botName, 'Safari', '3.0']
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      console.log("\\x1b[36m%s\\x1b[0m", "👉 QR Code ready! Silakan scan untuk menyambungkan " + config.botName);
    }
    if (connection === 'close') {
      const shouldReconnect = (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Koneksi terputus karena: ', lastDisconnect?.error, ', Menghubungkan ulang: ', shouldReconnect);
      if (shouldReconnect) {
        startBot();
      }
    } else if (connection === 'open') {
      console.log("\\x1b[32m%s\\x1b[0m", "🚀 " + config.botName + " BERKONEKSI 100% SECARA NORMAL!");
    }
  });

  sock.ev.on('creds.update', saveCreds);

  // Incoming Message Handler
  sock.ev.on('messages.upsert', async (m) => {
    try {
      const msg = m.messages[0];
      if (!msg.message) return;
      const from = msg.key.remoteJid;
      const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
      const isGroup = from.endsWith('@g.us');
      
      if (config.prefix && !text.startsWith(config.prefix)) return;
      const args = text.slice(config.prefix.length).trim().split(/ +/);
      const command = args.shift().toLowerCase();

      // Features Injected Check
      ${selectedFeatures.includes('auto-sticker') ? `
      if (command === 'sticker' || command === 's') {
        console.log('[FEATURE] Menjalankan Auto Sticker...');
        await sock.sendMessage(from, { text: config.mess.wait });
        // Simulating automatic visual media compilation here
      }` : ''}

      ${selectedFeatures.includes('dl-tiktok') ? `
      if (command === 'tiktok' || command === 'tt') {
        if (!args[0]) return await sock.sendMessage(from, { text: 'Sertakan URL TikTok!' });
        await sock.sendMessage(from, { text: config.mess.wait + '\\nLink: ' + args[0] });
      }` : ''}

      ${selectedFeatures.includes('ai-chat') ? `
      if (command === 'ai' || command === 'tanya') {
        if (!args[0]) return await sock.sendMessage(from, { text: 'Masukkan pertanyaan, contoh: ' + config.prefix + 'ai siapa pembuatmu?' });
        await sock.sendMessage(from, { text: '🤖 [Gemini AI Response]: Halo, saya bot asisten pintar dari ' + config.ownerName + '. Ada yang bisa dibantu?' });
      }` : ''}

      // Default Menu Command
      if (command === 'menu' || command === 'help') {
        let helpText = "╔══ ✨ *MAIN MENU - " + config.botName + "* ✨ ══╗\\n";
        helpText += "║ Halo kak! Selamat datang di menu utama.\\n";
        helpText += "║ Prefix Bot: " + config.prefix + "\\n";
        helpText += "║ Owner: " + config.ownerName + "\\n";
        helpText += "🛠️ *FITUR AKTIF:*\\n";
        ${selectedFeatures.map(f => `        helpText += "╠ ☑ *${f}*\\n";`).join('\n')}
        helpText += "╚════════════════════════╝\\n";
        helpText += "Ketik " + config.prefix + "ai [pernyataan] untuk mengaktifkan chatbot.";
        await sock.sendMessage(from, { text: helpText });
      }

    } catch (e) {
      console.error(e);
    }
  });
}

startBot();
`;
  } else {
    return `${header}
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const { Boom } = require("@hapi/boom");
const config = require("./config.js");

const sessionPath = "./session";
if (!fs.existsSync(sessionPath)) {
  fs.mkdirSync(sessionPath);
}

console.log("[SYSTEM] Memulai bot Baileys MD: " + config.botName);

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
  
  const sock = makeWASocket({
    logger: pino({ level: 'silent' }),
    printQRInTerminal: true,
    auth: state
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      console.log("👉 SCAN QR UNTUK MENYAMBUNGKAN BOT: " + config.botName);
    }
    if (connection === 'close') {
      const shouldReconnect = (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
      if (shouldReconnect) startBot();
    } else if (connection === 'open') {
      console.log("🚀 TERHUBUNG SUKSES!");
    }
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('messages.upsert', async (m) => {
    try {
      const msg = m.messages[0];
      if (!msg.message) return;
      const from = msg.key.remoteJid;
      const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
      
      if (!text.startsWith(config.prefix)) return;
      const args = text.slice(config.prefix.length).trim().split(/ +/);
      const command = args.shift().toLowerCase();

      // Feature Check Blocks
      ${selectedFeatures.includes('auto-sticker') ? `
      if (command === 'sticker' || command === 's') {
        await sock.sendMessage(from, { text: config.mess.wait + " (Auto Sticker)" });
      }` : ''}

      ${selectedFeatures.includes('dl-tiktok') ? `
      if (command === 'tiktok' || command === 'tt') {
        await sock.sendMessage(from, { text: config.mess.wait + " (Mendownload Video TikTok...)" });
      }` : ''}

      if (command === 'menu' || command === 'help') {
        let menuMsg = "🤖 *PRO BOT GENERATOR MD* 🤖\\n\\n";
        menuMsg += "Nama Bot: " + config.botName + "\\n";
        menuMsg += "Developer: " + config.developer + "\\n\\n";
        menuMsg += "*FITUR INSTALLED:*\\n";
        ${selectedFeatures.map(f => `        menuMsg += "▪ " + "${f.toUpperCase()}" + " (Aktif)\\n";`).join('\n')}
        await sock.sendMessage(from, { text: menuMsg });
      }
    } catch (err) {
      console.log(err);
    }
  });
}

startBot();
`;
  }
};

export const generateReadme = (scName: string, prefix: string, ownerName: string) => {
  return `# ${scName} - WhatsApp Bot Script

Generated by **APIN OFFICIAL - SC BOT CREATOR** on ${new Date().toLocaleDateString('id-ID')}.

## Info Bot
* **Bot Name**: ${scName}
* **Owner Name**: ${ownerName}
* **Command Prefix**: \`${prefix}\`
* **Created**: 2026-06-11

## Cara Penggunaan (Deployment)

1. Pastikan Anda sudah menginstal **Node.js** v18 atau v20 ke atas.
2. Ekstrak ZIP file ini ke komputer / hosting VPS Anda.
3. Buka direktori folder bot:
   \`\`\`bash
   cd ${scName.replace(/\s+/g, '-').toLowerCase()}
   \`\`\`
4. Install semua modul/dependencies:
   \`\`\`bash
   npm install
   \`\`\`
5. Jalankan Bot:
   \`\`\`bash
   npm start
   \`\`\`
   atau klik ganda file \`start.bat\` (Windows).
6. Scan Kode QR yang muncul di terminal menggunakan fitur **Perangkat Tertaut (Linked Devices)** di WhatsApp HP Anda.

---
*Created dynamically at AI Studio's APIN OFFICIAL Engine.*
`;
};

export const generatePackageJson = (scName: string, moduleSystem: string) => {
  const isEsm = moduleSystem === 'ESM';
  return `{
  "name": "${scName.replace(/\s+/g, '-').toLowerCase()}",
  "version": "1.0.0",
  "description": "WhatsApp Bot generated by APIN OFFICIAL SC BOT CREATOR",
  "main": "index.js",
  "type": "${isEsm ? 'module' : 'commonjs'}",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "@whiskeysockets/baileys": "^6.6.0",
    "pino": "^8.19.0",
    "qrcode-terminal": "^0.12.0",
    "awesome-phonenumber": "^5.10.0",
    "@hapi/boom": "^10.0.1",
    "axios": "^1.6.8"
  },
  "author": "APIN OFFICIAL",
  "license": "Apache-2.0"
}
`;
};

export const generateStartBat = () => {
  return `@echo off
title WA BOT SCRIPT GENERATED BY APIN OFFICIAL
echo Memulai Bot WhatsApp Anda...
node index.js
pause
`;
};
