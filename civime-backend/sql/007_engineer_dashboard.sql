-- Engineer Dashboard tables

CREATE TABLE IF NOT EXISTS engineer_projects (
  id TEXT PRIMARY KEY,
  engineer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  client TEXT,
  location TEXT,
  discipline TEXT,
  image TEXT,
  progress INT NOT NULL DEFAULT 0,
  due TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_requests (
  id TEXT PRIMARY KEY,
  engineer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  client TEXT,
  location TEXT,
  discipline TEXT,
  budget TEXT,
  received TEXT,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed sample engineer projects and requests for first provider/engineer user
INSERT INTO engineer_projects (id, engineer_id, title, client, location, discipline, image, progress, due)
SELECT p.id, u.id, p.title, p.client, p.location, p.discipline, p.image, p.progress, p.due
FROM (SELECT id FROM users WHERE role IN ('provider', 'engineer') ORDER BY created_at ASC LIMIT 1) u
CROSS JOIN (VALUES
  ('villa', 'Cantilever Stone Villa', 'Rohan Mehta', 'Pune, Maharashtra', 'Structural design', '/civime/dashboard/villa.webp', 72, '30 Jun 2027'),
  ('atrium', 'Botanical Atrium Office', 'Vertex Corp', 'Mumbai, Maharashtra', 'Steel and glazing', '/civime/dashboard/office.webp', 46, '15 Feb 2027'),
  ('courtyard', 'Heritage Courtyard Bungalow', 'Deshmukh Family', 'Lonavala, Maharashtra', 'Renovation assessment', '/civime/dashboard/contemporary.webp', 28, '10 Sep 2027')
) AS p(id, title, client, location, discipline, image, progress, due)
ON CONFLICT (id) DO NOTHING;

INSERT INTO project_requests (id, engineer_id, title, client, location, discipline, budget, received, image)
SELECT p.id, u.id, p.title, p.client, p.location, p.discipline, p.budget, p.received, p.image
FROM (SELECT id FROM users WHERE role IN ('provider', 'engineer') ORDER BY created_at ASC LIMIT 1) u
CROSS JOIN (VALUES
  ('terrace', 'Modern Terrace Villa', 'Rohan Kulkarni', 'Baner, Pune', 'Structural design · 4,200 sq.ft', '₹8–12 lakh', 'Today', '/civime/dashboard/villa.webp'),
  ('cafe', 'Boutique Café Facade', 'Meera Joshi', 'Koregaon Park, Pune', 'Facade engineering · 1,800 sq.ft', '₹3–5 lakh', 'Yesterday', '/civime/dashboard/office.webp')
) AS p(id, title, client, location, discipline, budget, received, image)
ON CONFLICT (id) DO NOTHING;