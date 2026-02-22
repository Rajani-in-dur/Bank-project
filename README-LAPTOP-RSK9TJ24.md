# Kodbank

A full-stack banking application built with Node.js, Express, MySQL, and vanilla JavaScript.

## Features

- User registration and login
- JWT-based authentication with HTTPOnly cookies
- Password hashing with bcrypt
- Balance checking with animated UI
- Secure token storage in database

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Database:** Aiven MySQL
- **Authentication:** JWT
- **Password Hashing:** bcrypt

## Project Structure

```
kodbank/
 ├── backend/
 │    ├── server.js
 │    ├── db.js
 │    ├── routes/
 │    │     └── auth.js
 │    └── middleware/
 │          └── verifyToken.js
 └── frontend/
       ├── register.html
       ├── login.html
       ├── dashboard.html
       ├── style.css
       └── script.js
```

## Setup

1. Clone the repository
2. Navigate to the backend directory: `cd kodbank/backend`
3. Install dependencies: `npm install`
4. Create a `.env` file in the backend directory with your database credentials:

```
DB_HOST=your_aiven_mysql_host
DB_USER=your_aiven_mysql_user
DB_PASSWORD=your_aiven_mysql_password
DB_NAME=your_aiven_mysql_database
JWT_SECRET=kodbanksecret
```

5. Run the server: `npm start`

The application will be available at `http://localhost:3000`

## Database Tables

### KodUser
- uid (INT PRIMARY KEY)
- username (VARCHAR)
- email (VARCHAR)
- password (VARCHAR)
- balance (DOUBLE DEFAULT 100000)
- phone (VARCHAR)
- role (VARCHAR DEFAULT 'Customer')

### UserToken
- tid (INT PRIMARY KEY AUTO_INCREMENT)
- token (TEXT)
- uid (INT)
- expiry (DATETIME)

## API Endpoints

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `GET /auth/balance` - Get user balance (requires authentication)
- `GET /userdashboard` - Dashboard page

## Security

- Passwords are hashed using bcrypt
- JWT tokens are stored in HTTPOnly cookies
- Tokens are validated against the database and checked for expiry
- CORS is enabled for cross-origin requests