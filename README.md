Facebook-like Starter (Django + Next.js)
=======================================
This is a minimal starter scaffold for local development.

BACKEND (Django)
  - location: backend/
  - Python/Django/DRF, uses SQLite for zero-config.
  - Install: python -m venv .venv; .\.venv\Scripts\activate; pip install -r requirements.txt
  - Run migrations: python manage.py migrate
  - Create superuser: python manage.py createsuperuser
  - Run server: python manage.py runserver 8000
  - Token verify endpoint: POST /api/users/verify-token/  (body: {"email":"...","token":"..."})

FRONTEND (Next.js)
  - location: frontend/
  - Run: npm install && npm run dev
  - Default pages: /auth/signin and /dashboard
  - This starter avoids any paid/external APIs; uses local backend and SQLite.

GIT
  - To push to git: git init; git add .; git commit -m "Initial"; git branch -M main; git remote add origin <your-repo-url>; git push -u origin main

--------------------------------------------------------------------
DEPLOY & PUSH
--------------------------------------------------------------------
I cannot push to your GitHub automatically without credentials.
To push manually:
  git init
  git add .
  git commit -m "Initial full feature scaffold"
  git branch -M main
  git remote add origin <your-repo-url>
  git push -u origin main

If you want me to push, provide either:
  - a Git remote URL **and** a personal access token (PAT) with repo scope,
  - or add me as a collaborator (not possible here).
