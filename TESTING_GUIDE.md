# Kodbank Application - Testing Guide

## Server Status
✅ **Server is running on http://localhost:3000**

## Application Flow

### 1. REGISTRATION
**URL:** http://localhost:3000/register.html

**Steps:**
1. Fill in all fields:
   - **User ID:** Any unique number (e.g., 101)
   - **Username:** Any unique username (e.g., john_doe)
   - **Email:** A valid email (e.g., john@example.com)
   - **Phone:** Phone number (e.g., 9876543210)
   - **Password:** A strong password
2. Click "Register" button
3. You will be **automatically redirected to Login page**

### 2. LOGIN
**URL:** http://localhost:3000/login.html

**Steps:**
1. Enter the username you registered with
2. Enter the password you registered with
3. Click "Login" button
4. **Console will show:** "Login successful, redirecting to dashboard..."
5. You will be **automatically redirected to Dashboard** (Check browser console if F12)

### 3. DASHBOARD
**URL:** http://localhost:3000/userdashboard (Auto-loaded after login)

**Features Available:**
- **Check Balance** - Click to see your account balance (₹100,000 default)
  - Shows balance with confetti animation 🎉
  - Token is verified from the HTTPOnly cookie
- **Transfer Money** - Send money to another registered user
- **View Transaction History** - See all your transactions
- **View Profile** - See and update your profile information

## How It Works Behind the Scenes

### Authentication Flow
1. User registers → Password is **hashed with bcrypt**
2. User logs in → Username & password validated
3. JWT token generated with 1-hour expiry
4. Token stored in **HTTPOnly cookie** (secure, not accessible via JavaScript)
5. Token also stored in database for validation
6. Dashboard verifies token before showing balance

### Security Features
✅ Passwords hashed with bcrypt (not stored in plain text)
✅ JWT tokens with 1-hour expiry
✅ HTTPOnly cookies (prevents XSS attacks)
✅ Token validation on each API call
✅ Database-backed token management

## Troubleshooting

### If login doesn't redirect to dashboard:
1. **Check Browser Console:** Press F12 → Console tab
   - Look for any error messages
   - Should see: "Login successful, redirecting to dashboard..."

2. **Verify Credentials:** Make sure you entered the correct username & password

3. **Check Server:** Ensure server is running
   ```
   netstat -ano | findstr :3000
   Should show process listening on port 3000
   ```

4. **Restart Server:**
   ```
   cd "c:\Users\rajan\OneDrive\Desktop\bank project\kodbank\backend"
   npm start
   ```

### If balance doesn't show:
1. Make sure you registered with a unique User ID
2. The registered email/phone should be unique
3. Check if login was successful (no error alerts)

## Example Test Case

**Register:**
- User ID: 1001
- Username: testuser
- Email: test@example.com
- Phone: 9876543210
- Password: Password123

**Login:**
- Username: testuser
- Password: Password123

**Dashboard:**
- Click "Check Balance"
- Should show: **Your Balance is: ₹100000**
- Confetti animation should appear

## Port Information
- **Frontend + Backend:** http://localhost:3000
- **API Endpoints:** http://localhost:3000/api/auth/*
- **Database:** Connected via Aiven MySQL

## Database Tables

### KodUser
Stores user information:
- uid: User ID (primary key)
- username: Unique username
- email: Unique email
- password: Hashed password
- balance: Account balance (default 100,000)
- phone: Phone number
- role: User role (always 'Customer' for now)

### UserToken
Stores JWT tokens and expiry:
- tid: Token ID (auto-increment)
- token: JWT token
- uid: Link to KodUser
- expiry: Token expiration time

### Transaction
Stores money transfers:
- transaction_id: Unique transaction ID
- sender_uid: Sender's user ID
- receiver_uid: Receiver's user ID
- amount: Transfer amount
- transaction_date: When the transfer happened
- status: Transfer status

## Files Modified
✅ backend/server.js - Added routes
✅ backend/db.js - Added query wrapper
✅ backend/routes/auth.js - Login/Register/Balance endpoints
✅ frontend/login.html - Login form with debugging
✅ frontend/register.html - Registration form
✅ frontend/dashboard.html - Dashboard UI
✅ frontend/script.js - All API calls and animations

## Next Steps
The application is **fully functional**. You can:
1. Register new users
2. Login with credentials
3. Check balance (with animation)
4. Transfer money between users
5. View transaction history
6. Update profile information
