import 'dotenv/config';
import express from 'express';
import path from 'path';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'url';
// Supabase removed for demo mode. We'll use in-memory data below.

const app = express();
const PORT = process.env.PORT || 3001;

// __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory demo data (replace with PostgreSQL later)
const demoUsers = [
  { id: 'u1', email: 'student@college.edu', password: 'password', first_name: 'Ava', role: 'student' },
  { id: 'u2', email: 'alumni@college.edu', password: 'password', first_name: 'Liam', role: 'alumni' },
  { id: 'u3', email: 'admin@college.edu', password: 'password', first_name: 'Noah', role: 'admin' },
];

const demoAlumniProfiles = [];

const demoEvents = [
  { id: 1, title: 'Tech Career Fair 2024', date: '2024-10-15', location: 'Main Campus Auditorium' },
  { id: 2, title: 'Alumni Networking Mixer', date: '2024-11-02', location: 'University Club' },
];

// Static assets
const viewsDir = path.join(__dirname, 'views');
app.use(express.static(viewsDir));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(viewsDir, 'index.html'));
});

// Login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(viewsDir, 'login.html'));
});

// ---------------- LOGIN POST ----------------
// server.js simplified login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const profile = demoUsers.find(u => u.email === email && u.password === password);
  if (!profile) return res.redirect('/login?error=1');
  switch (profile.role) {
    case 'student':
      return res.redirect(`/studentdashboard?name=${encodeURIComponent(profile.first_name)}`);
    case 'alumni':
      return res.redirect('/alumnidashboard');
    case 'admin':
      return res.redirect('/admindashboard');
    default:
      return res.redirect('/login?error=1');
  }
});

// --------------------------------------------

// Dashboards
app.get('/studentdashboard', (req, res) => {
  res.sendFile(path.join(viewsDir, 'StudentDashboard.html'));
});

app.get('/alumnidashboard', (req, res) => {
  res.sendFile(path.join(viewsDir, 'AlumniDashboard.html'));
});

app.get('/admindashboard', (req, res) => {
  res.sendFile(path.join(viewsDir, 'AdminDashboard.html'));
});

// Alumni registration (optional)
app.get('/alumniregistration', (req, res) => {
  res.sendFile(path.join(viewsDir, 'alumniregistration.html'));
});

app.post('/alumniregistration', (req, res) => {
  const { fullname, email, jobtitle, gradyear, consent, share } = req.body;
  const existing = demoUsers.find(u => u.email === email);
  const userId = existing ? existing.id : `u${demoUsers.length + 1}`;
  if (!existing) {
    demoUsers.push({ id: userId, email, password: 'password', first_name: fullname.split(' ')[0] || 'Alumni', role: 'alumni' });
  }
  demoAlumniProfiles.push({ id: userId, fullname, jobtitle, gradyear, consent, share });
  res.redirect('/thankyou');
});

// ---------------- JSON API for React frontend ----------------
// Auth JSON endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const profile = demoUsers.find(u => u.email === email && u.password === password);
  if (!profile) return res.status(401).json({ error: 'Invalid credentials' });
  const responseUser = { id: profile.id, email: profile.email, first_name: profile.first_name, role: profile.role };
  return res.json(responseUser);
});

// Alumni registration JSON endpoint
app.post('/api/alumniregistration', (req, res) => {
  const { fullname, email, jobtitle, gradyear, consent, share } = req.body;
  const existing = demoUsers.find(u => u.email === email);
  const userId = existing ? existing.id : `u${demoUsers.length + 1}`;
  if (!existing) demoUsers.push({ id: userId, email, password: 'password', first_name: fullname.split(' ')[0] || 'Alumni', role: 'alumni' });
  demoAlumniProfiles.push({ id: userId, fullname, jobtitle, gradyear, consent, share });
  return res.json({ ok: true });
});

// Events page
app.get('/events', (req, res) => {
  res.sendFile(path.join(viewsDir, 'events.html'));
});

// About page
app.get('/about', (req, res) => {
  res.sendFile(path.join(viewsDir, 'about.html'));
});

// Consent page
app.get('/consent', (req, res) => {
  res.sendFile(path.join(viewsDir, 'consent.html'));
});

app.get('/alumni', (req, res) => {
  res.sendFile(path.join(viewsDir, 'Alumni.html'));
});

// Thank you page
app.get('/thankyou', (req, res) => {
  res.sendFile(path.join(viewsDir, 'thankyou.html'));
});

// API for events
app.get('/api/events', (_req, res) => {
  res.json(demoEvents);
});

app.post('/api/events', (req, res) => {
  const newEvent = { id: demoEvents.length + 1, ...req.body };
  demoEvents.push(newEvent);
  res.json([newEvent]);
});

// 404 fallback
app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true });
});

// 404 fallback (keep last)
app.use((req, res) => {
  res.status(404).sendFile(path.join(viewsDir, '404.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
