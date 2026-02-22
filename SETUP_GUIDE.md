# 🚀 KODBANK - COMPLETE SETUP GUIDE

## ✅ Step 1: Get Aiven MySQL Database (FREE)

1. Go to: https://console.aiven.io/signup
2. Sign up for FREE account
3. Click "Create Service"
4. Select "MySQL"
5. Choose FREE plan
6. Click "Create Service"
7. Wait 2-3 minutes for database to start
8. Click on your service → "Overview" tab
9. Copy these details:
   - Host (Service URI hostname)
   - Port (usually 3306)
   - User (usually avnadmin)
   - Password

## ✅ Step 2: Configure .env File

Open `kodbank/.env` and update with your Aiven details:

```env
DB_HOST=your-service-name.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=your-password-here
DB_NAME=kodbank
JWT_SECRET=kodbanksecret
```

## ✅ Step 3: Install Dependencies

Open terminal in `kodbank` folder:

```bash
npm install
```

## ✅ Step 4: Run the Application

```bash
npm start
```

You'll see:
```
Connected to MySQL server
Database 'kodbank' created or already exists
Table KodUser created
Table UserToken created
Table Transaction created
Database setup completed successfully!

Server running on http://localhost:3000
Register: http://localhost:3000/register.html
Login: http://localhost:3000/login.html
```

## ✅ Step 5: Use the Application

### Register First User:
1. Open: http://localhost:3000/register.html
2. Fill form:
   - User ID: 1
   - Username: john
   - Email: john@example.com
   - Phone: 1234567890
   - Password: password123
3. Click Register

### Register Second User (for testing transfers):
1. User ID: 2
2. Username: jane
3. Email: jane@example.com
4. Phone: 9876543210
5. Password: password123

### Login:
1. Open: http://localhost:3000/login.html
2. Username: john
3. Password: password123
4. Click Login

### Test Features:
- ✅ Check Balance (₹100,000)
- ✅ Transfer Money to "jane"
- ✅ View Transaction History
- ✅ Update Profile

### Create Admin User:
1. Register a user normally
2. In Aiven Console → "Query Editor"
3. Run:
```sql
USE kodbank;
UPDATE KodUser SET role = 'Admin' WHERE username = 'john';
```
4. Login and go to: http://localhost:3000/admin

## 🎉 That's It!

Everything is automated. Just update .env and run `npm start`!

## 📝 Quick Reference

- Register: http://localhost:3000/register.html
- Login: http://localhost:3000/login.html
- Dashboard: http://localhost:3000/userdashboard
- Admin Panel: http://localhost:3000/admin

## ⚠️ Troubleshooting

**Error: "Access denied"**
- Check DB_USER and DB_PASSWORD in .env

**Error: "Cannot connect"**
- Check DB_HOST in .env
- Make sure Aiven service is running

**Error: "Port 3000 already in use"**
- Close other applications using port 3000
- Or change PORT in server.js
