# Kodbank - Full-Stack Banking Application

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **Database**: Aiven MySQL
- **Authentication**: JWT
- **Password Hashing**: bcrypt

## Setup Instructions

### 1. Database Setup
- Create a MySQL database on Aiven
- Run the SQL commands from `database.sql` to create tables
- Update `.env` file with your Aiven database credentials

### 2. Install Dependencies
```bash
cd kodbank
npm install
```

### 3. Configure Environment
Edit `.env` file with your database credentials:
```
DB_HOST=your_aiven_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=kodbank
JWT_SECRET=kodbanksecret
```

### 4. Run the Application
```bash
npm start
```

Server will start on http://localhost:3000

## Features
- User Registration with automatic Customer role
- Secure Login with JWT authentication
- Token stored in HTTPOnly cookies
- Password hashing with bcrypt
- Balance checking with token verification
- Beautiful UI with gradient backgrounds and animations
- Confetti animation on balance display

## API Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/balance` - Get user balance (protected)

## Pages
- `/register.html` - Registration page
- `/login.html` - Login page
- `/userdashboard` - Dashboard with balance check
