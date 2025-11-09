CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email, role) VALUES
  ('Alice Johnson', 'alice@example.com', 'Frontend Developer'),
  ('Bob Smith', 'bob@example.com', 'Backend Developer'),
  ('Charlie Brown', 'charlie@example.com', 'DevOps Engineer');