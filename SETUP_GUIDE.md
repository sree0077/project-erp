# ERP User & Role Management - Complete Setup Guide

## 📋 System Requirements

### **Operating System**
- Ubuntu 20.04+ / Debian 10+ / CentOS 8+ / macOS 10.15+ / Windows 10+

### **Software Requirements**
- **Python**: 3.8 or higher
- **Node.js**: 16.0 or higher
- **MySQL**: 8.0 or higher
- **Git**: Latest version

### **Hardware Requirements**
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 2GB free space
- **Network**: Internet connection for package downloads

---

## 🚀 Step-by-Step Installation

### **Step 1: Install System Dependencies**

#### **Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv nodejs npm mysql-server mysql-client git
```

#### **macOS (using Homebrew):**
```bash
brew install python3 node mysql git
```

#### **Windows:**
- Download Python from https://python.org
- Download Node.js from https://nodejs.org
- Download MySQL from https://dev.mysql.com/downloads/mysql/
- Download Git from https://git-scm.com

### **Step 2: MySQL Database Setup**

1. **Start MySQL service:**
   ```bash
   # Ubuntu/Debian
   sudo systemctl start mysql
   sudo systemctl enable mysql
   
   # macOS
   brew services start mysql
   ```

2. **Secure MySQL installation:**
   ```bash
   sudo mysql_secure_installation
   ```

3. **Create database and user:**
   ```bash
   mysql -u root -p
   ```
   
   In MySQL console:
   ```sql
   CREATE DATABASE erp_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'erp_user'@'localhost' IDENTIFIED BY 'YourStrongPassword123!';
   GRANT ALL PRIVILEGES ON erp_database.* TO 'erp_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

### **Step 3: Backend Setup**

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python3 -m venv venv
   
   # Activate virtual environment
   # Linux/macOS:
   source venv/bin/activate
   
   # Windows:
   venv\Scripts\activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your database credentials:
   ```
   SECRET_KEY=your-generated-secret-key
   DEBUG=True
   DB_NAME=erp_database
   DB_USER=erp_user
   DB_PASSWORD=YourStrongPassword123!
   DB_HOST=localhost
   DB_PORT=3306
   ```

5. **Generate Django secret key:**
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```
   Copy the output and replace `your-generated-secret-key` in `.env`

6. **Run database migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Create sample users:**
   ```bash
   python manage.py seed_users
   ```

8. **Start backend server:**
   ```bash
   python manage.py runserver 8000
   ```

### **Step 4: Frontend Setup**

1. **Open new terminal and navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   The `.env.local` should contain:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

4. **Start frontend server:**
   ```bash
   npm run dev
   ```

---

## 🧪 Testing the Installation

### **Backend Testing**
1. Open browser: http://localhost:8000/admin
2. Test API: http://localhost:8000/api/auth/users/

### **Frontend Testing**
1. Open browser: http://localhost:3000
2. Login with test credentials:
   - **Admin**: admin@example.com / admin123
   - **Manager**: manager@example.com / manager123
   - **Employee**: employee1@example.com / employee123

---

## 🔧 Troubleshooting

### **Common Issues**

#### **MySQL Connection Error**
```
Error: (2002, "Can't connect to local MySQL server")
```
**Solution**: Ensure MySQL service is running
```bash
sudo systemctl start mysql
```

#### **Python Module Not Found**
```
ModuleNotFoundError: No module named 'django'
```
**Solution**: Activate virtual environment and install dependencies
```bash
source venv/bin/activate
pip install -r requirements.txt
```

#### **Node.js Version Error**
```
Error: Node.js version not supported
```
**Solution**: Update Node.js to version 16+
```bash
# Ubuntu
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### **Port Already in Use**
```
Error: Port 8000 is already in use
```
**Solution**: Kill existing process or use different port
```bash
# Kill process on port 8000
sudo lsof -t -i tcp:8000 | xargs kill -9

# Or run on different port
python manage.py runserver 8001
```

---

## 📞 Support Information

If you encounter any issues during setup:

1. **Check logs**: Look for error messages in terminal output
2. **Verify requirements**: Ensure all system requirements are met
3. **Database connection**: Test MySQL connection independently
4. **Environment variables**: Double-check `.env` file configuration
5. **Port conflicts**: Ensure ports 3000 and 8000 are available

---

## 🎯 Expected Results

After successful setup:
- **Backend**: Django server running on http://localhost:8000
- **Frontend**: Next.js app running on http://localhost:3000
- **Database**: MySQL with sample users created
- **Authentication**: Login system working with test credentials
- **Role-based access**: Different dashboards for Admin/Manager/Employee roles
