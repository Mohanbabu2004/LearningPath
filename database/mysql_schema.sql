-- ===================================================
-- LearningPath - MySQL Database Schema & Seed Data
-- ===================================================

CREATE DATABASE IF NOT EXISTS learningpath
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE learningpath;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  gender VARCHAR(20) DEFAULT 'Male',
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'student',
  courses_count INT DEFAULT 0,
  completed_count INT DEFAULT 0,
  quiz_score VARCHAR(30) DEFAULT '0/100',
  learning_progress VARCHAR(20) DEFAULT '0%',
  status VARCHAR(20) DEFAULT 'Active',
  joined_date VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  level VARCHAR(50) DEFAULT 'Beginner to Advanced',
  status VARCHAR(20) DEFAULT 'Open'
);

CREATE TABLE IF NOT EXISTS user_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  language VARCHAR(64) NOT NULL,
  level VARCHAR(40) DEFAULT 'Beginner',
  topic VARCHAR(150) DEFAULT 'Introduction',
  percentage INT DEFAULT 0,
  completed TINYINT(1) DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_course (user_id, language)
);

CREATE TABLE IF NOT EXISTS quiz_results (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  quiz_id VARCHAR(80) NOT NULL,
  language VARCHAR(40) NOT NULL,
  level VARCHAR(40) NOT NULL,
  score INT NOT NULL,
  total_questions INT DEFAULT 100,
  correct INT NOT NULL,
  incorrect INT NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  passed TINYINT(1) DEFAULT 0,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO courses (slug, name, description, level, status) VALUES
  ('c', 'C', 'Master C fundamentals, pointers, memory management, and problem solving.', 'Beginner to Advanced', 'Open'),
  ('cpp', 'C++', 'Learn OOP, STL containers, and competitive programming in C++.', 'Beginner to Advanced', 'Open'),
  ('python', 'Python', 'Build scripts, automation, data analysis, and backend apps in Python.', 'Beginner to Advanced', 'Open'),
  ('java', 'Java', 'Object-oriented Java programming, collections, and enterprise basics.', 'Beginner to Advanced', 'Open'),
  ('javascript', 'JavaScript', 'Interactive web development, ES6+, DOM, and async programming.', 'Beginner to Advanced', 'Open'),
  ('html', 'HTML & CSS', 'Responsive layouts, Flexbox, CSS Grid, and semantic HTML5.', 'Beginner to Advanced', 'Open'),
  ('typescript', 'TypeScript', 'Type-safe JavaScript for scalable frontend and Node.js applications.', 'Beginner to Advanced', 'Open'),
  ('sql', 'SQL', 'Relational databases, queries, joins, and schema design.', 'Beginner to Advanced', 'Open');
