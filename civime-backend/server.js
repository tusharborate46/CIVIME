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
// --- Customer Dashboard APIs ---

// 1. Get customer profile + bookings + reviews + favorites
app.get('/api/customer/:userId/dashboard', async (req, res) => {
  const { userId } = req.params;
  try {
    const userRes = await pool.query(
      'SELECT id, full_name, email, phone, role, created_at FROM users WHERE id=$1',
      [userId]
    );
    if (!userRes.rows.length) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const bookingsRes = await pool.query(
      'SELECT * FROM bookings WHERE customer_id=$1 ORDER BY created_at DESC',
      [userId]
    );

    const reviewsRes = await pool.query(
      'SELECT * FROM reviews WHERE customer_id=$1 ORDER BY created_at DESC',
      [userId]
    );

    const favRes = await pool.query(
      'SELECT * FROM customer_favorites WHERE customer_id=$1 ORDER BY created_at DESC',
      [userId]
    );

    res.json({
      profile: userRes.rows[0],
      bookings: bookingsRes.rows,
      reviews: reviewsRes.rows,
      favorites: favRes.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Create booking / project request
app.post('/api/bookings', async (req, res) => {
  const {
    customer_id,
    service_id,
    project_id,
    engineer_id,
    title,
    category,
    location,
    budget,
    scheduled_at,
    notes,
  } = req.body;

  if (!customer_id) {
    return res.status(400).json({ error: 'customer_id is required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO bookings
       (customer_id, service_id, project_id, engineer_id, title, category, location, budget, scheduled_at, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING *`,
      [
        customer_id,
        service_id || null,
        project_id || null,
        engineer_id || null,
        title || null,
        category || null,
        location || null,
        budget || null,
        scheduled_at || null,
        notes || null,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Update booking status
app.patch('/api/bookings/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  try {
    const result = await pool.query(
      'UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *',
      [status, id]
    );
    if (!result.rows.length) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Favorites (optional if UI uses save/heart)
app.post('/api/customer/:userId/favorites', async (req, res) => {
  const { userId } = req.params;
  const { item_type, item_id } = req.body;
  if (!item_type || !item_id) {
    return res.status(400).json({ error: 'item_type and item_id required' });
  }
  try {
    const result = await pool.query(
      `INSERT INTO customer_favorites (customer_id, item_type, item_id)
       VALUES ($1,$2,$3)
       ON CONFLICT (customer_id, item_type, item_id) DO NOTHING
       RETURNING *`,
      [userId, item_type, item_id]
    );
    res.status(201).json(result.rows[0] || { message: 'Already saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// --- Customer Projects CRUD (for CustomerWorkspace) ---

const mapCustomerProject = (row) => ({
  id: row.id,
  title: row.title,
  image: row.image || '',
  created: row.created || '',
  end: row.end_date || '',
  progress: row.progress ?? 0,
  type: row.type || 'Residential',
  status: row.status || 'progress',
  engineerId: row.engineer_id || undefined,
  brief: row.brief || undefined,
  conceptDate: row.concept_date || undefined,
  plan: row.plan || undefined,
});

// GET user's dashboard projects
app.get('/api/customer/:userId/projects', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM customer_projects WHERE customer_id=$1 ORDER BY created_at DESC',
      [req.params.userId]
    );
    res.json(result.rows.map(mapCustomerProject));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE project
app.post('/api/customer/projects', async (req, res) => {
  const {
    customer_id,
    id,
    title,
    image,
    created,
    end,
    progress,
    type,
    status,
    engineerId,
    brief,
    conceptDate,
    plan,
  } = req.body;

  if (!customer_id || !title) {
    return res.status(400).json({ error: 'customer_id and title required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO customer_projects
       (id, customer_id, title, image, created, end_date, progress, type, status, engineer_id, brief, concept_date, plan)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       RETURNING *`,
      [
        id || String(Date.now()),
        customer_id,
        title,
        image || null,
        created || null,
        end || null,
        progress ?? 0,
        type || 'Residential',
        status || 'progress',
        engineerId || null,
        brief || null,
        conceptDate || null,
        plan || null,
      ]
    );
    res.status(201).json(mapCustomerProject(result.rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE project
app.patch('/api/customer/projects/:id', async (req, res) => {
  const { id } = req.params;
  const {
    title,
    image,
    created,
    end,
    progress,
    type,
    status,
    engineerId,
    brief,
    conceptDate,
    plan,
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE customer_projects SET
         title = COALESCE($1, title),
         image = COALESCE($2, image),
         created = COALESCE($3, created),
         end_date = COALESCE($4, end_date),
         progress = COALESCE($5, progress),
         type = COALESCE($6, type),
         status = COALESCE($7, status),
         engineer_id = COALESCE($8, engineer_id),
         brief = COALESCE($9, brief),
         concept_date = COALESCE($10, concept_date),
         plan = COALESCE($11, plan)
       WHERE id = $12
       RETURNING *`,
      [
        title ?? null,
        image ?? null,
        created ?? null,
        end ?? null,
        progress ?? null,
        type ?? null,
        status ?? null,
        engineerId ?? null,
        brief ?? null,
        conceptDate ?? null,
        plan ?? null,
        id,
      ]
    );
    if (!result.rows.length) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(mapCustomerProject(result.rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE project
app.delete('/api/customer/projects/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM customer_projects WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// --- Engineer Dashboard APIs ---

// 1. Get engineer's projects + requests
app.get('/api/engineer/:userId/dashboard', async (req, res) => {
  const { userId } = req.params;
  try {
    const projectsRes = await pool.query(
      'SELECT * FROM engineer_projects WHERE engineer_id=$1 ORDER BY created_at DESC',
      [userId]
    );
    const requestsRes = await pool.query(
      'SELECT * FROM project_requests WHERE engineer_id=$1 ORDER BY created_at DESC',
      [userId]
    );
    res.json({
      projects: projectsRes.rows,
      requests: requestsRes.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Accept or decline a project request
app.patch('/api/engineer/requests/:requestId', async (req, res) => {
  const { requestId } = req.params;
  const { status } = req.body;
  if (!['accepted', 'declined', 'pending'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  try {
    const result = await pool.query(
      'UPDATE project_requests SET status=$1 WHERE id=$2 RETURNING *',
      [status, requestId]
    );
    if (!result.rows.length) {
      return res.status(404).json({ error: 'Request not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Update project progress
app.patch('/api/engineer/projects/:projectId', async (req, res) => {
  const { projectId } = req.params;
  const { progress } = req.body;
  try {
    const result = await pool.query(
      'UPDATE engineer_projects SET progress=$1 WHERE id=$2 RETURNING *',
      [progress, projectId]
    );
    if (!result.rows.length) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});