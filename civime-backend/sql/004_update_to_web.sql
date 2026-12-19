-- 1. Change category from App Developer to Web Developer
UPDATE categories
SET name = 'Web Developer', slug = 'web-developer'
WHERE slug = 'app-developer';

-- 2. Change service title from Mobile App to Web
UPDATE services
SET title = 'Web Frontend Development',
    description = 'Responsive website UI development using HTML, CSS, React'
WHERE title = 'Mobile App Frontend Development';