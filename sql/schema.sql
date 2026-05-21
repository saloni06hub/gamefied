-- Schema for stem_quest backend
CREATE DATABASE IF NOT EXISTS stem_quest
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;
USE stem_quest;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student','admin') NOT NULL DEFAULT 'student',
  display_name VARCHAR(100),
  locale VARCHAR(10) DEFAULT 'en',
  last_active_at DATETIME NULL,
  current_streak INT NOT NULL DEFAULT 0,
  longest_streak INT NOT NULL DEFAULT 0,
  points_balance INT NOT NULL DEFAULT 0,
  unclaimed_points INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS subjects (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  key_slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS grades (
  level TINYINT UNSIGNED PRIMARY KEY,
  label VARCHAR(20) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS chapters (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  subject_id INT UNSIGNED NOT NULL,
  grade_level TINYINT UNSIGNED NOT NULL,
  title VARCHAR(200) NOT NULL,
  order_index INT UNSIGNED NOT NULL DEFAULT 0,
  FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
  FOREIGN KEY (grade_level) REFERENCES grades(level) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS topics (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT UNSIGNED NOT NULL,
  slug VARCHAR(100) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  difficulty ENUM('easy','medium','hard') DEFAULT 'easy',
  order_index INT UNSIGNED NOT NULL DEFAULT 0,
  UNIQUE KEY uq_topic_slug (chapter_id, slug),
  FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS topic_content (
  topic_id INT UNSIGNED PRIMARY KEY,
  explanation_html MEDIUMTEXT,
  animation_json MEDIUMTEXT,
  game_json MEDIUMTEXT,
  FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_topic_progress (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  topic_id INT UNSIGNED NOT NULL,
  status ENUM('not_started','in_progress','completed') NOT NULL DEFAULT 'not_started',
  score INT DEFAULT NULL,
  attempts INT NOT NULL DEFAULT 0,
  completed_at DATETIME NULL,
  UNIQUE KEY uq_user_topic (user_id, topic_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS points_ledger (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  source_type ENUM('completion','badge','quest','streak','admin') NOT NULL,
  source_id VARCHAR(64) NULL,
  delta INT NOT NULL,
  meta MEDIUMTEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_created (user_id, created_at),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS badges (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  key_slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  points_awarded INT NOT NULL DEFAULT 0,
  criteria_json MEDIUMTEXT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_badges (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  badge_id INT UNSIGNED NOT NULL,
  awarded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_badge (user_id, badge_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS quests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  key_slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  start_at DATETIME NULL,
  end_at DATETIME NULL,
  points_awarded INT NOT NULL DEFAULT 0,
  criteria_json MEDIUMTEXT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_quests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  quest_id INT UNSIGNED NOT NULL,
  status ENUM('active','completed','expired') NOT NULL DEFAULT 'active',
  progress_json MEDIUMTEXT NULL,
  completed_at DATETIME NULL,
  UNIQUE KEY uq_user_quest (user_id, quest_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (quest_id) REFERENCES quests(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS assistant_kb (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  topic_key VARCHAR(100) NOT NULL,
  question VARCHAR(255) NOT NULL,
  answer_md MEDIUMTEXT NOT NULL,
  solver_json MEDIUMTEXT NULL,
  INDEX idx_topic_key (topic_key)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS i18n_strings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  key_slug VARCHAR(150) NOT NULL,
  locale VARCHAR(10) NOT NULL,
  value TEXT NOT NULL,
  UNIQUE KEY uq_key_locale (key_slug, locale)
) ENGINE=InnoDB;

CREATE OR REPLACE VIEW v_user_points_alltime AS
SELECT user_id, SUM(delta) AS score FROM points_ledger GROUP BY user_id;

CREATE OR REPLACE VIEW v_user_points_week AS
SELECT user_id, SUM(delta) AS score FROM points_ledger
 WHERE YEARWEEK(created_at, 1) = YEARWEEK(CURDATE(), 1)
 GROUP BY user_id;

INSERT IGNORE INTO grades(level,label) VALUES
(6,'Class 6'),(7,'Class 7'),(8,'Class 8'),(9,'Class 9'),(10,'Class 10'),(11,'Class 11'),(12,'Class 12');
