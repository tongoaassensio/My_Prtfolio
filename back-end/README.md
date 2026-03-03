# Portfolio Backend

## 1) Create Database
Use PostgreSQL and create a database named `portfolio_db` (or update `.env`).

## 2) Environment
Copy `.env.example` to `.env` and set your DB values.

## 3) Install + Run
```bash
npm install
npm run dev
```

Server runs on `http://localhost:5000` by default.

## 4) Database Schema
Run these SQL files in order:

- `db/schema.sql`
- `db/seed.sql`

### Tables

#### `achievements`
- `achievement_id` SERIAL PRIMARY KEY
- `title` VARCHAR(150) NOT NULL
- `event` VARCHAR(150) NOT NULL
- `year` VARCHAR(10) NOT NULL
- `created_at` TIMESTAMP DEFAULT NOW()

#### `projects`
- `project_id` SERIAL PRIMARY KEY
- `name` VARCHAR(150) NOT NULL
- `stack` VARCHAR(255) NOT NULL
- `created_at` TIMESTAMP DEFAULT NOW()

## 5) API Endpoints

### Health
- `GET /api/health`

### Achievements
- `GET /api/achievements`
- `POST /api/achievements`
  - body: `{ "title": "...", "event": "...", "year": "2026" }`
- `DELETE /api/achievements/:id`

### Projects
- `GET /api/projects`