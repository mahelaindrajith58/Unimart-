-- Guide 04: MySQL Server and MySQL Workbench Setup
-- UniMart Monolithic Full-Stack Lab Series

-- 1. Create unimart schema with utf8mb4_0900_ai_ci collation
CREATE DATABASE IF NOT EXISTS unimart
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

-- 2. Create least-privilege unimart_app user
CREATE USER IF NOT EXISTS 'unimart_app'@'localhost'
  IDENTIFIED BY 'UniMartLocalApp#2026';

-- 3. Grant required least-privilege permissions to unimart_app
GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, INDEX, REFERENCES
ON unimart.* TO 'unimart_app'@'localhost';

-- 4. Apply privileges
FLUSH PRIVILEGES;

-- 5. Verify grants
SHOW GRANTS FOR 'unimart_app'@'localhost';
