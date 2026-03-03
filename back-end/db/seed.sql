INSERT INTO achievements (title, event, year) VALUES
  ('Dean''s List', 'Academic Excellence Program', '2025'),
  ('Hackathon Finalist', 'Campus Tech Fest', '2024')
ON CONFLICT DO NOTHING;

INSERT INTO projects (name, stack) VALUES
  ('Student Enrollment System', 'React, Node.js, PostgreSQL'),
  ('Portfolio Admin Dashboard', 'React, Vite, PostgreSQL API')
ON CONFLICT DO NOTHING;