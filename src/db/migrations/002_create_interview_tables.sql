CREATE TABLE IF NOT EXISTS designs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS favorites (
  user_id INT NOT NULL,
  design_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, design_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (design_id) REFERENCES designs(id)
);

DROP PROCEDURE IF EXISTS CreateIndexes;

CREATE PROCEDURE CreateIndexes()
BEGIN
    IF (SELECT COUNT(*) FROM information_schema.statistics WHERE table_name = 'favorites' AND index_name = 'idx_favorites_created_at' AND table_schema = DATABASE()) = 0 THEN
        CREATE INDEX idx_favorites_created_at ON favorites (created_at);
    END IF;

    IF (SELECT COUNT(*) FROM information_schema.statistics WHERE table_name = 'favorites' AND index_name = 'idx_favorites_designid_createdat' AND table_schema = DATABASE()) = 0 THEN
        CREATE INDEX idx_favorites_designid_createdat ON favorites (design_id, created_at);
    END IF;
END;

CALL CreateIndexes();
DROP PROCEDURE CreateIndexes;
