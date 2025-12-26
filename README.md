# Full Stack LMS (Django + React)

## Project Overview
A role-based Learning Management System (LMS) built with Django REST Framework (backend) and React (frontend).  
Includes JWT authentication, role-based access, course management, enrollments, and dashboard reporting.

## Features
- JWT authentication (Register, Login, Refresh, Logout)
- Role-based users: Admin, Instructor, Student
- Profile view/update
- Forgot password + reset password (token-based, MVP)
- Course categories (Admin manage)
- Courses (Create/Update/Delete by Instructor/Admin, public list/details)
- Student enrollment system
- Dashboard summary API (role-wise)

## Tech Stack
- Backend: Django, Django REST Framework, SimpleJWT, SQLite
- Frontend: React (Vite), React Router

## Setup Instructions

### Backend (Django)

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
Frontend runs at: http://localhost:5173
Backend runs at: http://127.0.0.1:8000

yaml
Copy code
```
