# ERP User & Role Management System

A complete ERP user management system with role-based access control (RBAC) built with Django REST Framework backend and Next.js frontend.

## Features

- **Authentication**: JWT-based login/logout system
- **Role-Based Access Control**: Three user roles with different permissions:
  - **Admin**: Full user management (create, view, edit, delete all users)
  - **Manager**: View and edit employees only
  - **Employee**: View and edit own profile only
- **User Management**: Complete CRUD operations for user accounts
- **Profile Management**: Users can view and update their profiles
- **Responsive Design**: Clean, modern UI built with Tailwind CSS

## Project Structure

```
├── backend/          # Django REST Framework API
├── frontend/         # Next.js React application
└── README.md         # This file
```

## Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- MySQL 8.0+

### Backend Setup

1. **Install and configure MySQL:**
   ```bash
   # Install MySQL Server (Ubuntu/Debian)
   sudo apt install mysql-server mysql-client

   # Create database and user
   mysql -u root -p
   CREATE DATABASE erp_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'erp_user'@'localhost' IDENTIFIED BY 'YourStrongPassword123!';
   GRANT ALL PRIVILEGES ON erp_database.* TO 'erp_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

2. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

3. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env file with your database credentials
   ```

6. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create sample users:**
   ```bash
   python manage.py seed_users
   ```

8. **Start the development server:**
   ```bash
   python manage.py runserver 8000
   ```

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local if needed (default API URL: http://localhost:8000/api)
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser and navigate to `http://localhost:3000`**

## Test Credentials

- **Admin**: `admin@example.com` / `admin123`
- **Manager**: `manager@example.com` / `manager123`
- **Employee**: `employee1@example.com` / `employee123`

## API Endpoints

- `POST /api/auth/login/` - User authentication
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/register/` - Register new user (Admin only)
- `GET /api/auth/users/` - List users (role-based filtering)
- `GET /api/auth/profile/` - View own profile
- `PATCH /api/auth/profile/` - Update own profile

## Technology Stack

### Backend
- Django 5.2.5
- Django REST Framework
- JWT Authentication
- MySQL Database
- Python 3.10+

### Frontend
- Next.js 13.5.1
- React 18.2.0
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- React Hook Form
- Zod (Validation)

## License

This project is for demonstration purposes only.
