DROP PROCEDURE IF EXISTS SeedDesigns;

CREATE PROCEDURE SeedDesigns()
BEGIN
    DECLARE i INT DEFAULT 1;
    SET FOREIGN_KEY_CHECKS = 0;
    TRUNCATE TABLE designs;
    SET FOREIGN_KEY_CHECKS = 1;
    WHILE i <= 300 DO
        INSERT INTO designs (name) VALUES (CONCAT('Design ', i));
        SET i = i + 1;
    END WHILE;
END;

CALL SeedDesigns();

DROP PROCEDURE SeedDesigns;
