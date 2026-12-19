INSERT INTO categories (name, slug) VALUES
('App Developer', 'app-developer'),
('Electrician', 'electrician'),
('Plumber', 'plumber')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO users (full_name, email, phone, password_hash, role) VALUES
('Demo Customer', 'customer@example.com', '9999999999', 'demo_hash', 'customer'),
('Pavan Provider', 'pavan.provider@example.com', '8888888888', 'demo_hash', 'provider')
ON CONFLICT (email) DO NOTHING;

INSERT INTO provider_profiles (user_id, business_name, bio, city)
SELECT id, 'Pavan Engineering', 'App and software services', 'Pune'
FROM users WHERE email = 'pavan.provider@example.com'
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO services (provider_id, category_id, title, description, price, price_unit)
SELECT pp.id, c.id, 'Mobile App Frontend Development',
       'React Native / Flutter UI development', 15000, 'project'
FROM provider_profiles pp, categories c
WHERE pp.business_name = 'Pavan Engineering'
  AND c.slug = 'app-developer'
ON CONFLICT DO NOTHING;