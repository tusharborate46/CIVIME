-- Customer Dashboard tables & updates

ALTER TABLE bookings ALTER COLUMN service_id DROP NOT NULL;

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS project_id TEXT,
ADD COLUMN IF NOT EXISTS engineer_id TEXT,
ADD COLUMN IF NOT EXISTS title TEXT,
ADD COLUMN IF NOT EXISTS category TEXT,
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS budget TEXT;

CREATE TABLE IF NOT EXISTS customer_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('project', 'engineer')),
  item_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(customer_id, item_type, item_id)
);

CREATE TABLE IF NOT EXISTS customer_projects (
  id TEXT PRIMARY KEY,
  customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  image TEXT,
  created TEXT,
  end_date TEXT,
  progress INT NOT NULL DEFAULT 0,
  type TEXT DEFAULT 'Residential',
  status TEXT DEFAULT 'progress',
  engineer_id TEXT,
  brief TEXT,
  concept_date TEXT,
  plan TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed sample projects for the first customer account if present
INSERT INTO customer_projects
(id, customer_id, title, image, created, end_date, progress, type, status, engineer_id, brief)
SELECT p.id, u.id, p.title, p.image, p.created, p.end_date, p.progress, p.type, p.status, p.engineer_id, p.brief
FROM (SELECT id FROM users WHERE role = 'customer' ORDER BY created_at ASC LIMIT 1) u
CROSS JOIN (VALUES
  ('villa', 'Modern Villa Design', '/civime/dashboard/villa.webp', '2026-12-14', '2027-06-30', 70, 'Residential', 'progress', 'arun', 'Development of a 2-story contemporary residential villa.'),
  ('office', 'Office Complex Plan', '/civime/dashboard/office.webp', '2026-12-05', '2026-12-12', 100, 'Commercial', 'complete', 'priya', 'An adaptable office complex with open workspaces.'),
  ('eco', 'Eco-Friendly Home', '/civime/dashboard/eco.webp', '2026-12-01', '2027-08-25', 40, 'Residential', 'awaiting', 'rajesh', 'A compact low-energy home with natural materials.'),
  ('courtyard', 'Courtyard Residence', '/civime/dashboard/contemporary.webp', '2026-11-20', '2027-07-16', 25, 'Residential', 'progress', 'neha', 'A brick residence arranged around a shaded central courtyard.'),
  ('studio-fitout', 'Minimalist Studio Fit-out', '/civime/dashboard/minimalist.webp', '2026-11-12', '2027-05-30', 55, 'Renovation', 'progress', 'ananya', 'A renovation concept for a light-filled creative studio.'),
  ('garden', 'Garden Annex Plan', '/civime/dashboard/eco.webp', '2026-10-24', '2026-11-21', 100, 'Residential', 'complete', 'arun', 'A garden annex designed for guests.')
) AS p(id, title, image, created, end_date, progress, type, status, engineer_id, brief)
ON CONFLICT (id) DO NOTHING;