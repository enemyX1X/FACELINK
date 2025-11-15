FaceLink - Fullstack Starter (Django REST + Next.js)

Structure:
  /backend  - Django project
  /frontend - Next.js app

Quick start:

# Backend
cd backend
python -m venv .venv
.\\.venv\\Scripts\\activate   # Windows
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000

# Frontend
cd frontend
npm install
# set BACKEND_URL in frontend/.env.local or environment
npm run dev

Register at /auth/register then sign in at /auth/signin.
