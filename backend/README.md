# ERP Backend - Django REST Framework API

The backend API for the ERP User & Role Management system built with Django REST Framework.

## Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Three user roles with different permissions
- **User Management API**: Complete CRUD operations for users
- **Profile Management**: User profile endpoints
- **CORS Support**: Cross-origin requests enabled for frontend
- **Custom User Model**: Email-based authentication instead of username

## Project Structure

```
backend/
├── erp_backend/           # Django project settings
│   ├── settings.py       # Main settings file
│   ├── urls.py           # URL configuration
│   └── wsgi.py           # WSGI configuration
├── authentication/       # Authentication app
│   ├── models.py         # User model
│   ├── views.py          # API views
│   ├── serializers.py    # DRF serializers
│   ├── permissions.py    # Custom permissions
│   ├── urls.py           # App URLs
│   └── management/       # Management commands
│       └── commands/
│           └── seed_users.py  # Create sample users
├── manage.py             # Django management script
└── requirements.txt      # Python dependencies
```

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- MySQL 8.0 or higher

### Installation

1. **Install MySQL Server:**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install mysql-server mysql-client libmysqlclient-dev

   # macOS (using Homebrew)
   brew install mysql

   # Windows: Download from https://dev.mysql.com/downloads/mysql/
   ```

2. **Create MySQL Database:**
   ```bash
   mysql -u root -p
   CREATE DATABASE erp_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'erp_user'@'localhost' IDENTIFIED BY 'erp_password';
   GRANT ALL PRIVILEGES ON erp_database.* TO 'erp_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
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

6. **Run database migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create a superuser (admin):**
   ```bash
   python manage.py createsuperuser
   ```

8. **Create sample users for testing:**
   ```bash
   python manage.py seed_users
   ```

### Development

1. **Start the development server:**
   ```bash
   python manage.py runserver 8000
   ```

2. **The API will be available at [http://localhost:8000](http://localhost:8000)**

### Troubleshooting

**MySQL Connection Issues:**
- Ensure MySQL server is running: `sudo systemctl start mysql`
- Verify database credentials in `.env` file
- Check if user has proper permissions on the database

**Migration Issues:**
- If you encounter migration conflicts, reset migrations:
  ```bash
  python manage.py migrate --fake authentication zero
  python manage.py makemigrations authentication
  python manage.py migrate
  ```

### Test Credentials

After running `python manage.py seed_users`, you can test with:

```
Admin User:
- Email: admin@example.com
- Password: admin123
- Permissions: Full access to all users and operations

Manager User:
- Email: manager@example.com
- Password: manager123
- Permissions: View/edit employees only

Employee Users:
- Email: employee1@example.com / employee2@example.com
- Password: employee123
- Permissions: View/edit own profile only
```

## API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/register/` - Register new user (Admin only)

### User Management
- `GET /api/auth/users/` - List users (role-based filtering)
- `POST /api/auth/users/` - Create user (Admin only)
- `GET /api/auth/users/{id}/` - Get user details
- `PATCH /api/auth/users/{id}/` - Update user
- `DELETE /api/auth/users/{id}/` - Delete user (Admin only)

### Profile Management
- `GET /api/auth/profile/` - Get current user profile
- `PATCH /api/auth/profile/` - Update current user profile

## User Roles and Permissions

### Admin
- Full access to all endpoints
- Can create, view, edit, and delete any user
- Can access admin panel

### Manager
- Can view all employees and other managers
- Can edit employee profiles
- Cannot edit or delete admin users
- Cannot create new users

### Employee
- Can only view and edit their own profile
- Cannot access other users' data
- Limited to profile endpoints only

## Database Schema

### User Model
```python
class User(AbstractUser):
    email = models.EmailField(unique=True)  # Primary identifier
    first_name = models.CharField(max_length=30)
    last_name = models.CharField(max_length=30)
    role = models.CharField(choices=[
        ('admin', 'Admin'),
        ('manager', 'Manager'),
        ('employee', 'Employee')
    ])
    department = models.CharField(max_length=100, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    avatar = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

## Authentication

- **JWT Tokens**: Access tokens with 60-minute expiration
- **Refresh Tokens**: 7-day expiration with rotation
- **Email-based**: Users login with email instead of username
- **Token Blacklisting**: Logout invalidates tokens

## Sample Data

The `seed_users` management command creates:
- 1 Admin user: `admin@example.com` / `admin123`
- 1 Manager user: `manager@example.com` / `manager123`
- 2 Employee users: `employee1@example.com` / `employee123`

## Configuration

### Environment Variables
Create a `.env` file in the backend directory:
```
SECRET_KEY=your-secret-key-here
DEBUG=True

# MySQL Database Configuration
DB_NAME=erp_database
DB_USER=erp_user
DB_PASSWORD=erp_password
DB_HOST=localhost
DB_PORT=3306
```

### CORS Settings
Configured to allow requests from:
- `http://localhost:3000` (Frontend development)
- `http://127.0.0.1:3000`

## Dependencies

- **Django**: Web framework
- **Django REST Framework**: API framework
- **djangorestframework-simplejwt**: JWT authentication
- **django-cors-headers**: CORS support
- **python-decouple**: Environment variable management
- **PyMySQL**: Pure Python MySQL database adapter

## Management Commands

- `python manage.py seed_users` - Create sample users for testing
- `python manage.py migrate` - Apply database migrations
- `python manage.py createsuperuser` - Create admin user
- `python manage.py runserver` - Start development server

## Testing

Test the API endpoints using curl or a tool like Postman:

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "admin123"}'

# Get users (with token)
curl -X GET http://localhost:8000/api/auth/users/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
