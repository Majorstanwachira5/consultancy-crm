const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const path = require('path');
const axios = require('axios'); // Import axios

const app = express();
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
}));
app.use(bodyParser.json());

const SECRET = 'dev-secret-change-this';

const dbFile = path.join(__dirname, 'data.db');
const db = new Database(dbFile);

// Initialize tables if not present
db.prepare(`CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT,
  name TEXT
)`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  type TEXT,
  url TEXT,
  category TEXT,
  created_at TEXT
)`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS certifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  body TEXT,
  issued_by TEXT,
  valid_until TEXT,
  created_at TEXT
)`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS contents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  slug TEXT,
  body TEXT,
  status TEXT,
  updated_at TEXT
)`).run();

db.prepare(`CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT,
  value INTEGER,
  created_at TEXT
)`).run();

// Seed admin if none
const adminCount = db.prepare('SELECT COUNT(*) as c FROM admins').get().c;
if (adminCount === 0) {
  const hash = bcrypt.hashSync('Password123!', 8);
  db.prepare('INSERT INTO admins (email,password,name) VALUES (?,?,?)').run('admin@oohokay.com', hash, 'Admin User');
  console.log('Seeded admin: admin@oohokay.com / Password123!');
}

// Seed some resources / contents / certifications / analytics if empty
function seedIfEmpty(table, rows) {
  const c = db.prepare(`SELECT COUNT(*) as c FROM ${table}`).get().c;
  if (c === 0) {
    const insert = {
      resources: db.prepare('INSERT INTO resources (title,type,url,category,created_at) VALUES (?,?,?,?,?)'),
      certifications: db.prepare('INSERT INTO certifications (title,body,issued_by,valid_until,created_at) VALUES (?,?,?,?,?)'),
      contents: db.prepare('INSERT INTO contents (title,slug,body,status,updated_at) VALUES (?,?,?,?,?)'),
      analytics_events: db.prepare('INSERT INTO analytics_events (event,value,created_at) VALUES (?,?,?)')
    }[table];
    for (const r of rows) {
      insert.run(...r);
    }
  }
}

seedIfEmpty('resources', [
  ['GDPR Quick Guide (PDF)','pdf','/files/gdpr-quick-guide.pdf','guide', new Date().toISOString()],
  ['Consent Management Toolkit','doc','/files/consent-toolkit.docx','toolkit', new Date().toISOString()]
]);

seedIfEmpty('certifications', [
  ['ISO 27001 Implementation Support','We provided guidance to obtain ISO 27001','DataProtect Co.','2026-12-31', new Date().toISOString()]
]);

seedIfEmpty('contents', [
  ['Home - Hero','home-hero','Welcome to DataProtect Co.','published', new Date().toISOString()],
  ['Services Overview','services','Our core services include GDPR, Risk Assessments, IT Security Audits','published', new Date().toISOString()]
]);

seedIfEmpty('analytics_events', [
  ['visits', 120, new Date().toISOString()],
  ['leads', 12, new Date().toISOString()],
  ['downloads', 7, new Date().toISOString()]
]);

// Auth
app.post('/api/auth/login', (req,res) => {
  const {email, password} = req.body;
  const row = db.prepare('SELECT * FROM admins WHERE email = ?').get(email);
  if (!row) return res.status(401).json({error:'Invalid credentials'});
  if (!bcrypt.compareSync(password, row.password)) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({id: row.id, email: row.email, name: row.name}, SECRET, {expiresIn: '8h'});
  res.json({token, name: row.name, email: row.email});
});

function authMiddleware(req,res,next){
  const header = req.headers.authorization;
  if (!header) {
      console.log('Auth failed: Missing token');
      return res.status(401).json({error:'Missing token'});
  }
  const token = header.split(' ')[1];
  try {
    const data = jwt.verify(token, SECRET);
    req.user = data;
    next();
  } catch(e) {
    console.log('Auth failed: Invalid token', e.message);
    res.status(401).json({error:'Invalid token'});
  }
}

// Dashboard summary
app.get('/api/dashboard', authMiddleware, (req,res) => {
  try {
    const resources = db.prepare('SELECT COUNT(*) as c FROM resources').get().c;
    const certifications = db.prepare('SELECT COUNT(*) as c FROM certifications').get().c;
    const contents = db.prepare('SELECT COUNT(*) as c FROM contents').get().c;
    
    // Safely get analytics with fallback
    let visits = 0;
    let leads = 0;
    try {
      const visitsResult = db.prepare('SELECT SUM(value) as v FROM analytics_events WHERE event = ?').get('visits');
      visits = visitsResult?.v || 0;
      const leadsResult = db.prepare('SELECT SUM(value) as v FROM analytics_events WHERE event = ?').get('leads');
      leads = leadsResult?.v || 0;
    } catch (e) {
      console.log('Analytics query error (using defaults):', e.message);
    }
    
    res.json({resources, certifications, contents, visits, leads});
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({error: 'Failed to fetch dashboard data'});
  }
});

// Analytics timeseries
app.get('/api/analytics', authMiddleware, (req,res) => {
  const rows = db.prepare('SELECT event, value, created_at FROM analytics_events ORDER BY created_at ASC').all();
  res.json(rows);
});

// Resources CRUD
app.get('/api/resources', authMiddleware, (req,res) => {
  const rows = db.prepare('SELECT * FROM resources ORDER BY created_at DESC').all();
  res.json(rows);
});
app.post('/api/resources', authMiddleware, async (req,res) => {
  const {title,type,url,category} = req.body;
  const created_at = new Date().toISOString();
  const info = db.prepare('INSERT INTO resources (title,type,url,category,created_at) VALUES (?,?,?,?,?)').run(title,type,url,category,created_at);

  try {
    // Attempt to send data to the external backend service
    await axios.post('http://host.docker.internal:4000/api/resources', {
      title,
      type,
      url,
      category,
      created_at,
      crm_id: info.lastInsertRowid // Include CRM's ID for potential linking
    });
    console.log('Resource successfully sent to external backend.');
  } catch (error) {
    console.error('Failed to send resource to external backend:', error.message);
    // Optionally, handle error more gracefully, e.g., log to a separate system, queue for retry
  }

  res.json({id: info.lastInsertRowid});
});
app.put('/api/resources/:id', authMiddleware, (req,res) => {
  const {title,type,url,category} = req.body;
  db.prepare('UPDATE resources SET title=?,type=?,url=?,category=? WHERE id=?').run(title,type,url,category,req.params.id);
  res.json({ok:true});
});
app.delete('/api/resources/:id', authMiddleware, (req,res) => {
  db.prepare('DELETE FROM resources WHERE id=?').run(req.params.id);
  res.json({ok:true});
});

// Certifications CRUD
app.get('/api/certifications', authMiddleware, (req,res) => {
  res.json(db.prepare('SELECT * FROM certifications ORDER BY created_at DESC').all());
});
app.post('/api/certifications', authMiddleware, (req,res) => {
  const {title,body,issued_by,valid_until} = req.body;
  const created_at = new Date().toISOString();
  const r = db.prepare('INSERT INTO certifications (title,body,issued_by,valid_until,created_at) VALUES (?,?,?,?,?)').run(title,body,issued_by,valid_until,created_at);
  res.json({id: r.lastInsertRowid});
});
app.put('/api/certifications/:id', authMiddleware, (req,res) => {
  const {title,body,issued_by,valid_until} = req.body;
  db.prepare('UPDATE certifications SET title=?,body=?,issued_by=?,valid_until=? WHERE id=?').run(title,body,issued_by,valid_until,req.params.id);
  res.json({ok:true});
});
app.delete('/api/certifications/:id', authMiddleware, (req,res) => {
  db.prepare('DELETE FROM certifications WHERE id=?').run(req.params.id);
  res.json({ok:true});
});

// Content management
app.get('/api/contents', authMiddleware, (req,res) => {
  res.json(db.prepare('SELECT * FROM contents ORDER BY updated_at DESC').all());
});
app.post('/api/contents', authMiddleware, (req,res) => {
  const {title,slug,body,status} = req.body;
  const updated_at = new Date().toISOString();
  const r = db.prepare('INSERT INTO contents (title,slug,body,status,updated_at) VALUES (?,?,?,?,?)').run(title,slug,body,status,updated_at);
  res.json({id: r.lastInsertRowid});
});
app.put('/api/contents/:id', authMiddleware, (req,res) => {
  const {title,slug,body,status} = req.body;
  const updated_at = new Date().toISOString();
  db.prepare('UPDATE contents SET title=?,slug=?,body=?,status=?,updated_at=? WHERE id=?').run(title,slug,body,status,updated_at,req.params.id);
  res.json({ok:true});
});
app.delete('/api/contents/:id', authMiddleware, (req,res) => {
  db.prepare('DELETE FROM contents WHERE id=?').run(req.params.id);
  res.json({ok:true});
});

// Simple analytics event add
app.post('/api/analytics', authMiddleware, (req,res) => {
  const {event, value} = req.body;
  db.prepare('INSERT INTO analytics_events (event, value, created_at) VALUES (?,?,?)').run(event, value || 1, new Date().toISOString());
  res.json({ok:true});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server listening on', PORT));
