-- Guide 04: Workbench Connection & Inspection Test
SELECT VERSION();
USE unimart;
SELECT DATABASE();
SHOW TABLES;

-- Safe data inspection query example
-- SELECT id, university_email, role, created_at
-- FROM users
-- ORDER BY created_at DESC
-- LIMIT 20;
