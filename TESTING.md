# Testing Guide

This guide explains how to test the College Login System to ensure everything works correctly.

## 🧪 Manual Testing

### Prerequisites
- Backend server running on http://localhost:5000
- Frontend server running on http://localhost:5173
- Database initialized with schema

### Test Case 1: User Registration

**Steps:**
1. Open http://localhost:5173
2. Click "Register here" link
3. Enter username: `testuser1`
4. Enter password: `password123`
5. Click "Register" button

**Expected Result:**
- ✅ Success message appears
- ✅ Redirected to login page after 2 seconds
- ✅ User created in database

**Verify in Database:**
```sql
SELECT * FROM users WHERE username = 'testuser1';
```

### Test Case 2: Registration Validation

**Test 2a: Short Username**
1. Try username: `ab` (less than 3 chars)
2. Enter password: `password123`
3. Click "Register"

**Expected:** Error message "Username must be at least 3 characters long"

**Test 2b: Short Password**
1. Enter username: `testuser2`
2. Try password: `pass` (less than 8 chars)
3. Click "Register"

**Expected:** Error message "Password must be at least 8 characters long"

**Test 2c: Invalid Characters**
1. Try username: `test@user` (contains @)
2. Enter password: `password123`
3. Click "Register"

**Expected:** Error message about invalid characters

**Test 2d: Duplicate Username**
1. Try username: `testuser1` (already exists)
2. Enter password: `password123`
3. Click "Register"

**Expected:** Error message "Username already exists"

### Test Case 3: User Login

**Steps:**
1. Go to http://localhost:5173/login
2. Enter username: `testuser1`
3. Enter password: `password123`
4. Click "Login" button

**Expected Result:**
- ✅ Redirected to dashboard
- ✅ Dashboard shows user information
- ✅ Welcome message with username

### Test Case 4: Login Validation

**Test 4a: Invalid Credentials**
1. Enter username: `testuser1`
2. Enter password: `wrongpassword`
3. Click "Login"

**Expected:** Error message "Invalid credentials"

**Test 4b: Non-existent User**
1. Enter username: `nonexistent`
2. Enter password: `password123`
3. Click "Login"

**Expected:** Error message "Invalid credentials"

**Test 4c: Empty Fields**
1. Leave username empty
2. Enter password: `password123`
3. Click "Login"

**Expected:** Browser validation or error message

### Test Case 5: Dashboard Access

**Test 5a: Authenticated Access**
1. Login successfully
2. Navigate to http://localhost:5173/dashboard

**Expected:**
- ✅ Dashboard loads
- ✅ Shows user ID
- ✅ Shows username
- ✅ Shows member since date

**Test 5b: Unauthenticated Access**
1. Logout or clear localStorage
2. Try to access http://localhost:5173/dashboard

**Expected:** Redirected to login page

### Test Case 6: Logout

**Steps:**
1. Login successfully
2. Go to dashboard
3. Click "Logout" button

**Expected Result:**
- ✅ Redirected to login page
- ✅ Token removed from localStorage
- ✅ Cannot access dashboard without logging in again

### Test Case 7: Data Persistence

**Steps:**
1. Register a new user
2. Stop backend server
3. Stop frontend server
4. Restart both servers
5. Login with the same credentials

**Expected Result:**
- ✅ User can still login
- ✅ User data is still in database
- ✅ Dashboard shows correct information

### Test Case 8: Session Management

**Test 8a: Valid Token**
1. Login successfully
2. Open browser DevTools → Application → Local Storage
3. Verify token exists
4. Refresh page

**Expected:** Still logged in, dashboard accessible

**Test 8b: Invalid Token**
1. Login successfully
2. Open DevTools → Local Storage
3. Modify the token value
4. Try to access dashboard

**Expected:** Redirected to login page

**Test 8c: Expired Token**
1. Login successfully
2. Wait for token to expire (24 hours by default)
3. Try to access dashboard

**Expected:** Redirected to login page

## 🔌 API Testing

### Using cURL

**Test Registration:**
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"apitest","password":"password123"}'
```

**Expected Response:**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

**Test Login:**
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"apitest","password":"password123"}'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "apitest"
  }
}
```

**Test Get User (with token):**
```bash
curl -X GET http://localhost:5000/api/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "id": 1,
  "username": "apitest",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Test Health Check:**
```bash
curl http://localhost:5000/health
```

**Expected Response:**
```json
{
  "status": "healthy",
  "database": "connected",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Using Postman

1. Import these requests into Postman:

**POST /api/register**
- URL: `http://localhost:5000/api/register`
- Method: POST
- Body (JSON):
```json
{
  "username": "postmantest",
  "password": "password123"
}
```

**POST /api/login**
- URL: `http://localhost:5000/api/login`
- Method: POST
- Body (JSON):
```json
{
  "username": "postmantest",
  "password": "password123"
}
```

**GET /api/user**
- URL: `http://localhost:5000/api/user`
- Method: GET
- Headers:
  - Key: `Authorization`
  - Value: `Bearer YOUR_TOKEN`

## 🗄️ Database Testing

### Verify User Creation

```sql
-- Check if user exists
SELECT * FROM users WHERE username = 'testuser1';

-- Check password is hashed
SELECT username, password_hash FROM users;
-- password_hash should start with $2b$ (bcrypt)

-- Check timestamp
SELECT username, created_at FROM users;
-- created_at should be set automatically
```

### Verify Constraints

```sql
-- Try to insert duplicate username (should fail)
INSERT INTO users (username, password_hash)
VALUES ('testuser1', 'somehash');
-- Expected: ERROR: duplicate key value violates unique constraint

-- Check index exists
SELECT indexname, indexdef FROM pg_indexes
WHERE tablename = 'users';
-- Should show idx_users_username
```

## 🔒 Security Testing

### Test 1: Password Hashing

**Verify:**
1. Register a user
2. Check database:
```sql
SELECT password_hash FROM users WHERE username = 'testuser1';
```
3. Password should be hashed (starts with $2b$)
4. Should NOT be plain text

### Test 2: SQL Injection Prevention

**Test with malicious input:**
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin'\'' OR '\''1'\''='\''1","password":"password123"}'
```

**Expected:** Input treated as literal string, not SQL

### Test 3: JWT Token Security

**Test with invalid token:**
```bash
curl -X GET http://localhost:5000/api/user \
  -H "Authorization: Bearer invalid.token.here"
```

**Expected:** 401 Unauthorized

**Test without token:**
```bash
curl -X GET http://localhost:5000/api/user
```

**Expected:** 401 Unauthorized

### Test 4: CORS Protection

**Test from different origin:**
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Origin: http://malicious-site.com" \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test"}'
```

**Expected:** CORS error (if origin not allowed)

## 📊 Performance Testing

### Response Time Test

```bash
# Test registration response time
time curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"perftest","password":"password123"}'
```

**Expected:** < 200ms

### Load Test (Simple)

```bash
# Register 10 users quickly
for i in {1..10}; do
  curl -X POST http://localhost:5000/api/register \
    -H "Content-Type: application/json" \
    -d "{\"username\":\"user$i\",\"password\":\"password123\"}" &
done
wait
```

**Expected:** All requests succeed

## ✅ Testing Checklist

Before submitting your assignment, verify:

### Functionality
- [ ] User can register with valid credentials
- [ ] Registration validates username (3-50 chars, alphanumeric + underscore)
- [ ] Registration validates password (8-128 chars)
- [ ] Duplicate username is rejected
- [ ] User can login with correct credentials
- [ ] Invalid credentials are rejected
- [ ] Dashboard shows user information
- [ ] User can logout
- [ ] Protected routes require authentication
- [ ] Data persists after server restart

### Security
- [ ] Passwords are hashed in database
- [ ] JWT tokens are generated correctly
- [ ] Invalid tokens are rejected
- [ ] SQL injection is prevented
- [ ] CORS is configured correctly
- [ ] Error messages don't expose sensitive data

### Database
- [ ] Users table exists
- [ ] Username unique constraint works
- [ ] Timestamps are set automatically
- [ ] User IDs are auto-incrementing
- [ ] Index on username exists

### API
- [ ] POST /api/register works
- [ ] POST /api/login works
- [ ] GET /api/user works (with auth)
- [ ] GET /health works
- [ ] Proper HTTP status codes returned
- [ ] JSON responses are valid

### Frontend
- [ ] Login form works
- [ ] Registration form works
- [ ] Dashboard displays correctly
- [ ] Navigation works
- [ ] Error messages display
- [ ] Loading states work
- [ ] Responsive design works

## 🐛 Common Issues

### Issue: "Database connection failed"
**Solution:** 
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Ensure database exists

### Issue: "CORS error"
**Solution:**
- Check FRONTEND_URL in backend .env
- Verify it matches frontend URL exactly
- Restart backend server

### Issue: "Invalid token"
**Solution:**
- Check JWT_SECRET is set
- Verify token is being sent correctly
- Check token hasn't expired

### Issue: "User not found"
**Solution:**
- Verify user exists in database
- Check username spelling
- Ensure database schema is initialized

## 📝 Test Results Template

Use this template to document your testing:

```
# Test Results - College Login System

Date: [DATE]
Tester: [YOUR NAME]

## Registration Tests
- [ ] Valid registration: PASS/FAIL
- [ ] Username validation: PASS/FAIL
- [ ] Password validation: PASS/FAIL
- [ ] Duplicate username: PASS/FAIL

## Login Tests
- [ ] Valid login: PASS/FAIL
- [ ] Invalid credentials: PASS/FAIL
- [ ] Empty fields: PASS/FAIL

## Dashboard Tests
- [ ] Authenticated access: PASS/FAIL
- [ ] Unauthenticated redirect: PASS/FAIL
- [ ] User data display: PASS/FAIL

## Security Tests
- [ ] Password hashing: PASS/FAIL
- [ ] JWT authentication: PASS/FAIL
- [ ] SQL injection prevention: PASS/FAIL

## Data Persistence
- [ ] Data survives restart: PASS/FAIL

Notes:
[Add any issues or observations]
```

## 🎓 For Your Assignment

Include these test results in your assignment submission to demonstrate thorough testing!
