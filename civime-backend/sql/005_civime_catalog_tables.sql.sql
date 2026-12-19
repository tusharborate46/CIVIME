-- ==========================================
-- CIVIME DATABASE UPDATE FOR CONSTRUCTION / CIVIL ENGINEERING CATALOG
-- ==========================================

BEGIN;

-- 1. Contact form table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Projects table matching frontend Project type
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  image TEXT NOT NULL,
  gallery TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL,
  meta TEXT NOT NULL,
  detail TEXT NOT NULL,
  requirements TEXT[] NOT NULL DEFAULT '{}',
  budget INT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Engineers table matching frontend Engineer type
CREATE TABLE IF NOT EXISTS engineers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image TEXT,
  role TEXT NOT NULL,
  location TEXT NOT NULL,
  detail TEXT NOT NULL,
  skills TEXT[] NOT NULL DEFAULT '{}',
  portfolio TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Clean old dummy services and categories safely (fixes foreign key error)
DELETE FROM service_images
WHERE service_id IN (
  SELECT s.id
  FROM services s
  JOIN categories c ON c.id = s.category_id
  WHERE c.slug NOT IN ('residential', 'commercial', 'interior', 'renovation', 'infrastructure')
);

DELETE FROM bookings
WHERE service_id IN (
  SELECT s.id
  FROM services s
  JOIN categories c ON c.id = s.category_id
  WHERE c.slug NOT IN ('residential', 'commercial', 'interior', 'renovation', 'infrastructure')
);

DELETE FROM services
WHERE category_id IN (
  SELECT id FROM categories
  WHERE slug NOT IN ('residential', 'commercial', 'interior', 'renovation', 'infrastructure')
);

DELETE FROM categories
WHERE slug NOT IN ('residential', 'commercial', 'interior', 'renovation', 'infrastructure');

-- 5. Insert real website categories
INSERT INTO categories (name, slug) VALUES
('Residential', 'residential'),
('Commercial', 'commercial'),
('Interior', 'interior'),
('Renovation', 'renovation'),
('Infrastructure', 'infrastructure')
ON CONFLICT (slug) DO NOTHING;

-- 6. Seed 7 projects from catalog.ts
INSERT INTO projects (id, title, image, gallery, category, location, type, meta, detail, requirements, budget, sort_order) VALUES
(
  'courtyard-villa',
  'Modern Courtyard Villa',
  'market-villa',
  'villa',
  'Residential',
  'Pune',
  'New build',
  'Single-family home · Concept design',
  'A terraced family home organized around a sheltered courtyard. The example brief calls for shaded outdoor living, daylight throughout the home and a layout that follows the slope of the site.',
  ARRAY['Review the site survey and slope', 'Develop an initial structural concept', 'Coordinate drainage and retaining walls'],
  2,
  8
),
(
  'harbour-workspace',
  'Harbour District Workspace',
  'market-office',
  'commercial',
  'Commercial',
  'Mumbai',
  'New build',
  'Office building · Schematic design',
  'A compact commercial building with adaptable floor plates and an active street frontage. The focus is on a structural grid that can accommodate different tenant layouts over time.',
  ARRAY['Compare structural grid options', 'Coordinate service cores and vertical circulation', 'Prepare a preliminary construction estimate'],
  3,
  7
),
(
  'timber-stone-interior',
  'Timber & Stone Residence',
  'market-interior',
  'interior',
  'Interior',
  'Pune',
  'Fit-out',
  'Residential interior · Design development',
  'A quiet, tactile interior built around a sculptural stair, a restrained material palette and custom storage. The example scope covers the living area, entry and the transition between floors.',
  ARRAY['Produce a lighting and joinery plan', 'Document finish specifications', 'Coordinate with the stair fabricator'],
  0,
  5
),
(
  'east-connector',
  'East Connector Viaduct',
  'market-viaduct',
  'construction',
  'Infrastructure',
  'Nagpur',
  'Site works',
  'Transport infrastructure · Site planning',
  'An illustrative elevated road segment where construction access and continuity of local traffic shape the programme. The scope concentrates on documentation and coordination rather than a live tender.',
  ARRAY['Review site access and staging constraints', 'Coordinate survey and inspection records', 'Outline a sequence for the proposed works'],
  4,
  6
),
(
  'garden-home-renovation',
  'Garden Home Renovation',
  'villa',
  'market-villa',
  'Renovation',
  'Nashik',
  'Retrofit',
  'Existing residence · Feasibility',
  'An older home is being reconsidered for multigenerational living. The example starts with an assessment of the existing structure before changing openings or adding a covered garden room.',
  ARRAY['Document existing conditions', 'Assess proposed wall openings', 'Plan construction in occupied phases'],
  1,
  4
),
(
  'neighbourhood-studios',
  'Neighbourhood Studios',
  'commercial',
  'market-office',
  'Commercial',
  'Pune',
  'Fit-out',
  'Flexible workspace · Design development',
  'A small workplace conversion with meeting rooms, independent studios and shared amenities. Acoustic separation and a flexible electrical layout are the priorities in this sample scope.',
  ARRAY['Prepare a measured layout', 'Coordinate partitions and services', 'Review acoustic separation at shared walls'],
  1,
  3
),
(
  'compact-apartment',
  'Compact Apartment Refresh',
  'interior',
  'market-interior',
  'Interior',
  'Mumbai',
  'Retrofit',
  'Apartment · Feasibility',
  'A city apartment needs a clearer circulation route and storage that does not block daylight. This example illustrates how a small brief can distinguish essential work from optional finishes.',
  ARRAY['Survey the existing rooms', 'Compare storage layouts', 'Prepare a phased finish schedule'],
  0,
  2
)
ON CONFLICT (id) DO NOTHING;

-- 7. Seed 6 engineers from catalog.ts
INSERT INTO engineers (id, name, image, role, location, detail, skills, portfolio) VALUES
(
  'structural-engineer',
  'Sample Engineer A',
  'engineer-a',
  'Structural Engineer',
  'Pune',
  'This example shows how a structural specialist could explain the role they play in turning a residential concept into a coordinated set of drawings.',
  ARRAY['Structural coordination', 'Concrete detailing', 'Drawing review'],
  'market-villa'
),
(
  'architect',
  'Sample Engineer B',
  'engineer-b',
  'Architect',
  'Mumbai',
  'An example profile focused on early design conversations, from planning a room sequence to explaining how a building meets the street.',
  ARRAY['Site programming', 'Architectural planning', 'Concept development'],
  'market-office'
),
(
  'civil-engineer',
  'Sample Engineer C',
  'engineer-c',
  'Civil Engineer',
  'Nashik',
  'This example illustrates how a civil engineer could describe site preparation, quantities and the practical constraints that influence a project budget.',
  ARRAY['Site planning', 'Quantity estimation', 'Drainage coordination'],
  'construction'
),
(
  'site-supervisor',
  'Sample Engineer D',
  'engineer-d',
  'Site Supervisor',
  'Pune',
  'A sample profile that emphasizes construction sequencing, communicating site observations and keeping inspection records organized.',
  ARRAY['Site coordination', 'Progress reporting', 'Quality checks'],
  'market-viaduct'
),
(
  'interior-designer',
  'Sample Designer E',
  NULL,
  'Interior Designer',
  'Mumbai',
  'An example of a fit-out profile that makes the scope of design, materials and fabrication conversations easy to understand.',
  ARRAY['Space planning', 'Finish schedules', 'Joinery coordination'],
  'market-interior'
),
(
  'surveyor',
  'Sample Surveyor F',
  NULL,
  'Surveyor',
  'Nagpur',
  'This example shows how survey work can be presented to a client before concept design or construction setting-out begins.',
  ARRAY['Measured surveys', 'Level records', 'Setting-out coordination'],
  'market-viaduct'
)
ON CONFLICT (id) DO NOTHING;

COMMIT;