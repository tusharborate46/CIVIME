const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('CIVIME backend is running ✅');
});

// 1. Full catalog matching catalog.ts
app.get('/api/catalog', async (req, res) => {
  try {
    const projectsRes = await pool.query(
      'SELECT * FROM projects ORDER BY sort_order DESC'
    );
    const engineersRes = await pool.query(
      'SELECT * FROM engineers ORDER BY created_at ASC'
    );

    const projects = projectsRes.rows.map((p) => ({
      id: p.id,
      title: p.title,
      image: p.image,
      gallery: p.gallery,
      category: p.category,
      location: p.location,
      type: p.type,
      meta: p.meta,
      detail: p.detail,
      requirements: p.requirements,
      budget: p.budget,
      order: p.sort_order,
    }));

    const engineers = engineersRes.rows.map((e) => ({
      id: e.id,
      name: e.name,
      image: e.image || undefined,
      role: e.role,
      location: e.location,
      detail: e.detail,
      skills: e.skills,
      portfolio: e.portfolio,
    }));

    res.json({
      categories: [
        'Residential',
        'Commercial',
        'Interior',
        'Renovation',
        'Infrastructure',
      ],
      specialties: [
        'Civil Engineer',
        'Structural Engineer',
        'Architect',
        'Interior Designer',
        'Site Supervisor',
        'Surveyor',
      ],
      budgets: [
        'Under ₹25 lakh',
        '₹25–75 lakh',
        '₹75 lakh–₹2 crore',
        'Over ₹2 crore',
        'Not specified',
      ],
      cities: ['Pune', 'Mumbai', 'Nashik', 'Nagpur'],
      projects,
      engineers,
    });
  } catch (err) {
    console.error('Catalog error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Separate endpoints (optional for frontend)
app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM projects ORDER BY sort_order DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/engineers', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM engineers ORDER BY created_at ASC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, slug FROM categories ORDER BY name'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Contact form -> contact_messages
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO contact_messages (name, email, message) VALUES ($1,$2,$3) RETURNING *',
      [name, email, message]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Register form -> users
app.post('/api/auth/register', async (req, res) => {
  const { full_name, email, phone, password, role } = req.body;
  if (!full_name || !email || !password) {
    return res.status(400).json({ error: 'Required fields missing' });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (full_name, email, phone, password_hash, role)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING id, full_name, email, phone, role`,
      [full_name, email, phone || null, hash, role || 'customer']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Email already registered' });
    }
    res.status(500).json({ error: err.message });
  }
});

// 4. Login form
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  try {
    const result = await pool.query('SELECT * FROM users WHERE email=$1', [
      email,
    ]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const user = result.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});