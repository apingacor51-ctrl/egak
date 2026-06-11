import JSZip from 'jszip';
import { ScriptConfig } from '../types';
import { 
  generateConfigJs, 
  generateIndexJs, 
  generatePackageJson, 
  generateReadme, 
  generateStartBat 
} from '../data/defaultData';

/**
 * Builds a functional WhatsApp Bot system ZIP based on user custom configuration parameters.
 */
export async function generateBotZip(config: ScriptConfig, moduleSystem: 'ESM' | 'CommonJS'): Promise<Blob> {
  const zip = new JSZip();

  // Root files
  const packageJsonContent = generatePackageJson(config.scName, moduleSystem);
  const configContent = generateConfigJs(
    config.scName, 
    config.devNumber, 
    config.prefix, 
    config.ownerName, 
    config.ownerNumber, 
    config.selectedFeatures
  );
  const indexContent = generateIndexJs(config.scName, moduleSystem, config.selectedFeatures);
  const readmeContent = generateReadme(config.scName, config.prefix, config.ownerName);
  const startBatContent = generateStartBat();

  zip.file('package.json', packageJsonContent);
  zip.file('config.js', configContent);
  zip.file('index.js', indexContent);
  zip.file('README.md', readmeContent);
  zip.file('start.bat', startBatContent);

  // Core sub-directories
  zip.folder('session'); // Creates empty directory for WhatsApp QR auth creds
  zip.folder('database'); // Database JSON schemas
  
  // Custom Library Folder with exemplary modular functions
  const libFolder = zip.folder('lib');
  if (libFolder) {
    libFolder.file('helper.js', `/**
 * APIN OFFICIAL - WhatsApp Bot helper algorithms
 */
function parsePhoneNumber(num) {
  return num.replace(/[^0-9]/g, '');
}

module.exports = { parsePhoneNumber };
`);
  }

  // Exemplary plugins list
  const pluginsFolder = zip.folder('plugins');
  if (pluginsFolder) {
    pluginsFolder.file('runtime-status.js', `/**
 * Bot runtime checker script
 */
module.exports = {
  command: ['runtime', 'uptime'],
  exec: async (sock, msg) => {
    const uptime = process.uptime();
    await sock.sendMessage(msg.from, { text: "⏱️ Bot active uptime: " + Math.round(uptime) + " seconds" });
  }
};
`);
  }

  // Assets folder with custom / default logo.jpg
  const assetsFolder = zip.folder('assets');
  if (assetsFolder) {
    if (config.logoFile) {
      // Decode base64 image and save
      try {
        const logoBase64Clean = config.logoFile.split(',')[1] || config.logoFile;
        assetsFolder.file('logo.jpg', logoBase64Clean, { base64: true });
      } catch (e) {
        console.error('Error writing custom logo, writing fallback', e);
        assetsFolder.file('logo.jpg', 'FALLBACK_LOGO_TEXT');
      }
    } else {
      // Small dummy JPEG byte placeholder to make it work 100%
      // A 1x1 black pixel JPG base64
      const defaultJpgBase64 = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=';
      assetsFolder.file('logo.jpg', defaultJpgBase64, { base64: true });
    }
  }

  return await zip.generateAsync({ type: 'blob' });
}
