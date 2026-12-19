SELECT 'categories' AS table_name, COUNT(*) AS total FROM categories
UNION ALL
SELECT 'projects', COUNT(*) FROM projects
UNION ALL
SELECT 'engineers', COUNT(*) FROM engineers;
SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5;
SELECT id, full_name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 5;
SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5;