-- Выполнить в PHPMyAdmin (вкладка SQL) для базы ChatBotTests

CREATE DATABASE IF NOT EXISTS ChatBotTests;
USE ChatBotTests;

CREATE TABLE IF NOT EXISTS Items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  `desc` TEXT NOT NULL
);
