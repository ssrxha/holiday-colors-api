CREATE DATABASE holiday_colors;
USE holiday_colors;

CREATE TABLE colors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  meaning VARCHAR(100) NOT NULL
);

CREATE TABLE looks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  item_type ENUM('clothing', 'makeup', 'accessory') NOT NULL,
  occasion ENUM('christmas', 'new_year') NOT NULL,
  color_id INT NOT NULL,
  FOREIGN KEY (color_id) REFERENCES colors(id)
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user'
);
