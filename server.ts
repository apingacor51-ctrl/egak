import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

// Default initial data objects imported
import { 
  INITIAL_FEATURES, 
  INITIAL_BASE_SCRIPTS, 
  INITIAL_SETTINGS, 
  INITIAL_RECORDS, 
  INITIAL_REQUESTS 
} from './src/data/defaultData';
import { FeatureItem, BaseScriptOption, AppSettings, CreateRecord, FeatureRequest } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Ensure database folders and file exist
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface DatabaseSchema {
  features: FeatureItem[];
  baseScripts: BaseScriptOption[];
  settings: AppSettings;
  records: CreateRecord[];
  requests: FeatureRequest[];
}

const defaultDb: DatabaseSchema = {
  features: INITIAL_FEATURES,
  baseScripts: INITIAL_BASE_SCRIPTS,
  settings: INITIAL_SETTINGS,
  records: INITIAL_RECORDS,
  requests: INITIAL_REQUESTS
};

function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
      return defaultDb;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    parsed.settings = { ...INITIAL_SETTINGS, ...parsed.settings };
    return parsed;
  } catch (error) {
    console.error('Error reading DB, using defaults:', error);
    return defaultDb;
  }
}

function writeDb(data: DatabaseSchema) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing DB:', error);
  }
}

// ==========================================
// API ENDPOINTS
// ==========================================

// Global Stats
app.get('/api/stats', (req, res) => {
  const db = readDb();
  const totalCreate = db.records.length;
  // Let's count downloads as any record which is verified
  const totalDownload = db.records.filter(r => r.status === 'Downloaded' || r.status === 'Ready Download').length;
  const totalRequestFitur = db.requests.length;
  // Users estimated from unique developer numbers
  const uniqueUsers = new Set(db.records.map(r => r.developerNumber));
  const totalUser = uniqueUsers.size || 1;

  res.json({
    totalCreate,
    totalDownload,
    totalRequestFitur,
    totalUser
  });
});

// Settings Endpoints
app.get('/api/settings', (req, res) => {
  const db = readDb();
  res.json(db.settings);
});

app.post('/api/settings', (req, res) => {
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json(db.settings);
});

// Features Endpoints (Admin controls)
app.get('/api/features', (req, res) => {
  const db = readDb();
  res.json(db.features);
});

app.post('/api/features', (req, res) => {
  const db = readDb();
  const newFeature: FeatureItem = {
    id: req.body.id || `feat-${Date.now()}`,
    name: req.body.name,
    description: req.body.description,
    category: req.body.category || 'other',
    enabled: req.body.enabled !== undefined ? req.body.enabled : true
  };
  db.features.push(newFeature);
  writeDb(db);
  res.status(201).json(newFeature);
});

app.put('/api/features/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const index = db.features.findIndex(f => f.id === id);
  if (index !== -1) {
    db.features[index] = { ...db.features[index], ...req.body };
    writeDb(db);
    res.json(db.features[index]);
  } else {
    res.status(404).json({ error: 'Feature not found' });
  }
});

app.delete('/api/features/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const filtered = db.features.filter(f => f.id !== id);
  if (filtered.length !== db.features.length) {
    db.features = filtered;
    writeDb(db);
    res.json({ success: true, message: 'Feature removed successfully' });
  } else {
    res.status(404).json({ error: 'Feature not found' });
  }
});

// Base Scripts Endpoints
app.get('/api/base-scripts', (req, res) => {
  const db = readDb();
  res.json(db.baseScripts);
});

app.post('/api/base-scripts', (req, res) => {
  const db = readDb();
  const newScript: BaseScriptOption = {
    id: req.body.id || `sc-${Date.now()}`,
    name: req.body.name,
    version: req.body.version || 'v1.0.0',
    moduleSystem: req.body.moduleSystem || 'CommonJS',
    type: req.body.type || 'Custom',
    enabled: true
  };
  db.baseScripts.push(newScript);
  writeDb(db);
  res.status(201).json(newScript);
});

app.delete('/api/base-scripts/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  db.baseScripts = db.baseScripts.filter(bs => bs.id !== id);
  writeDb(db);
  res.json({ success: true });
});

// Request Fitur Endpoints
app.get('/api/requests', (req, res) => {
  const db = readDb();
  res.json(db.requests);
});

app.post('/api/requests', (req, res) => {
  const db = readDb();
  const newRequest: FeatureRequest = {
    id: `req-${Math.floor(1000 + Math.random() * 9000)}`,
    name: req.body.name,
    description: req.body.description,
    priority: req.body.priority || 'medium',
    status: 'pending',
    userEmail: req.body.userEmail || 'Client User',
    createdAt: new Date().toISOString()
  };
  db.requests.unshift(newRequest);
  writeDb(db);
  res.status(201).json(newRequest);
});

app.put('/api/requests/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const index = db.requests.findIndex(r => r.id === id);
  if (index !== -1) {
    db.requests[index] = { ...db.requests[index], ...req.body };
    writeDb(db);
    res.json(db.requests[index]);
  } else {
    res.status(404).json({ error: 'Request not found' });
  }
});

// Create Records History Code
app.get('/api/records', (req, res) => {
  const db = readDb();
  res.json(db.records);
});

app.post('/api/records', (req, res) => {
  const db = readDb();
  const scCode = `APIN-${Math.floor(100000 + Math.random() * 900000)}`;
  const newRecord: CreateRecord = {
    id: scCode,
    scName: req.body.scName,
    developerNumber: req.body.developerNumber,
    prefix: req.body.prefix || '.',
    ownerName: req.body.ownerName || 'Apin Owner',
    ownerNumber: req.body.ownerNumber || req.body.developerNumber,
    baseScript: req.body.baseScript || 'Baileys Multi-Device (MD)',
    selectedFeatures: req.body.selectedFeatures || [],
    createdAt: new Date().toISOString(),
    status: 'Ready Download'
  };
  db.records.unshift(newRecord);
  writeDb(db);
  res.status(201).json(newRecord);
});

app.put('/api/records/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const index = db.records.findIndex(r => r.id === id);
  if (index !== -1) {
    db.records[index] = { ...db.records[index], ...req.body };
    writeDb(db);
    res.json(db.records[index]);
  } else {
    res.status(404).json({ error: 'Record not found' });
  }
});

app.delete('/api/records/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  db.records = db.records.filter(r => r.id !== id);
  writeDb(db);
  res.json({ success: true });
});

// Reset Database Logs endpoint (Admin safety reset)
app.post('/api/reset-db', (req, res) => {
  writeDb(defaultDb);
  res.json({ success: true, message: 'All database modules restored to original settings' });
});


// ==========================================
// VITE DEV SERVER / PRODUCTION SERVING
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[APIN SC BUILDER] Server running on http://localhost:${PORT}`);
  });
}

startServer();
