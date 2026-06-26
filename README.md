# AWAAZ AI — Citizen Document Assistant

Monorepo scaffold for AWAAZ AI: full-stack web app (React + TypeScript frontend, Spring Boot backend, PostgreSQL). Includes OCR, AI assistant stubs (Gemini), and storage adapters (S3 / Cloudinary).

See `./.env.sample` for environment variables and `docker-compose.yml` to run locally.

Quick start (with Docker):

```bash
cp .env.sample .env
# edit .env to add keys (GEMINI_API_KEY, AWS / CLOUDINARY creds)
docker compose up --build

# Frontend: http://localhost:3000
# Backend API: http://localhost:8080/api
```

Development notes:
- Backend: `backend/` (Maven Spring Boot)
- Frontend: `frontend/` (Vite + React + TypeScript + Tailwind)

Fill secrets in `.env` and follow README sections for deploying to production.
