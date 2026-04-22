# Useful Commands Reference

Quick reference for common commands you'll need.

## 📦 Installation

```bash
# Install all dependencies
npm install                    # In backend directory
npm install                    # In frontend directory

# Or use the setup script
./setup.sh                     # Linux/Mac
setup.bat                      # Windows
```

## 🗄️ Database Commands

```bash
# Create database
createdb college_login

# Drop database (if you need to start over)
dropdb college_login

# Run schema
psql college_login < backend/database/schema.sql

# Connect to database
psql college_login

# View all users
psql college_login -c "SELECT * FROM users;"

# Delete all users (for testing)
psql college_login -c "TRUNCATE TABLE users RESTART IDENTITY CASCADE;"

# Check if database exists
psql -l | grep college_login
```

## 🚀 Running the Application

```bash
# Start backend (development mode with auto-reload)
cd backend
npm run dev

# Start backend (production mode)
cd backend
npm start

# Start frontend (development mode)
cd frontend
npm run dev

# Build frontend for production
cd frontend
npm run build

# Preview production build
cd frontend
npm run preview
```

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run tests with coverage
cd backend
npm run test:coverage

# Run tests in watch mode
cd backend
npm run test:watch

# Run frontend tests
cd frontend
npm test
```

## 🔍 Debugging

```bash
# Check backend logs
cd backend
npm run dev
# Watch console output

# Check database connection
psql college_login -c "SELECT NOW();"

# Test API endpoint
curl http://localhost:5000/health

# Check if port is in use
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :5173

# Linux/Mac
lsof -i :5000
lsof -i :5173
```

## 🧹 Cleanup

```bash
# Remove node_modules
rm -rf backend/node_modules
rm -rf frontend/node_modules

# Remove build files
rm -rf frontend/dist
rm -rf frontend/build

# Remove logs
rm -rf backend/logs
rm backend/*.log

# Clean npm cache
npm cache clean --force
```

## 📊 Database Queries

```sql
-- View all users
SELECT * FROM users;

-- Count users
SELECT COUNT(*) FROM users;

-- Find user by username
SELECT * FROM users WHERE username = 'testuser';

-- View recent users
SELECT * FROM users ORDER BY created_at DESC LIMIT 10;

-- Delete specific user
DELETE FROM users WHERE username = 'testuser';

-- Reset auto-increment
ALTER SEQUENCE users_id_seq RESTART WITH 1;

-- Check table structure
\d users

-- View indexes
\di
```

## 🔐 Security

```bash
# Generate random JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use openssl
openssl rand -hex 32

# Check password hash format
psql college_login -c "SELECT username, LEFT(password_hash, 10) FROM users;"
```

## 📝 Git Commands

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Create .gitignore
cat > .gitignore << EOF
node_modules/
.env
dist/
build/
*.log
EOF

# Push to GitHub
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## 🚀 Deployment (Render)

```bash
# Login to Render CLI (if installed)
render login

# Deploy from CLI
render deploy

# View logs
render logs <service-name>

# Run database migration
render run psql $DATABASE_URL < backend/database/init.sql
```

## 🔧 Environment Setup

```bash
# Copy environment templates
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Edit environment files
# Windows
notepad backend/.env
notepad frontend/.env

# Linux/Mac
nano backend/.env
nano frontend/.env
```

## 📦 Package Management

```bash
# Update all dependencies
cd backend && npm update
cd frontend && npm update

# Check for outdated packages
npm outdated

# Install specific version
npm install express@4.18.2

# Remove package
npm uninstall package-name

# List installed packages
npm list --depth=0
```

## 🌐 Network Testing

```bash
# Test backend API
curl http://localhost:5000/health

# Test registration
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# Test login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# Test with token
curl -X GET http://localhost:5000/api/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Check if services are running
# Windows
netstat -ano | findstr LISTENING

# Linux/Mac
netstat -tuln | grep LISTEN
```

## 🔄 Reset Everything

```bash
# Complete reset (use with caution!)

# 1. Stop all servers (Ctrl+C in terminals)

# 2. Remove node_modules
rm -rf backend/node_modules frontend/node_modules

# 3. Remove build files
rm -rf frontend/dist

# 4. Drop and recreate database
dropdb college_login
createdb college_login
psql college_login < backend/database/schema.sql

# 5. Reinstall dependencies
cd backend && npm install
cd ../frontend && npm install

# 6. Restart servers
cd backend && npm run dev &
cd frontend && npm run dev &
```

## 📱 Quick Test Sequence

```bash
# Complete test from scratch

# 1. Setup
createdb college_login
psql college_login < backend/database/schema.sql

# 2. Start servers (in separate terminals)
cd backend && npm run dev
cd frontend && npm run dev

# 3. Test registration
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"quicktest","password":"password123"}'

# 4. Test login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"quicktest","password":"password123"}'

# 5. Verify in database
psql college_login -c "SELECT * FROM users WHERE username='quicktest';"
```

## 🎯 Common Tasks

### Add a new user manually
```sql
-- Don't do this in production! Use the API.
-- This is just for testing.
INSERT INTO users (username, password_hash)
VALUES ('manualuser', '$2b$10$hashedpasswordhere');
```

### Check application status
```bash
# Check if backend is running
curl http://localhost:5000/health

# Check if frontend is accessible
curl http://localhost:5173

# Check database connection
psql college_login -c "SELECT 1;"
```

### View application logs
```bash
# Backend logs (if using pm2 or similar)
tail -f backend/logs/app.log

# Or just watch the console where npm run dev is running
```

### Backup database
```bash
# Backup
pg_dump college_login > backup.sql

# Restore
psql college_login < backup.sql
```

## 💡 Tips

1. **Keep terminals organized**: Use separate terminal windows/tabs for backend, frontend, and database
2. **Use nodemon**: Already configured with `npm run dev` for auto-reload
3. **Check logs**: Always check console output for errors
4. **Test incrementally**: Test each feature as you build it
5. **Use Postman**: Great for testing API endpoints
6. **Git commit often**: Commit working code frequently

## 🆘 Emergency Commands

```bash
# Kill process on port (if port is stuck)
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Reset npm
rm -rf node_modules package-lock.json
npm install

# Reset database completely
dropdb college_login
createdb college_login
psql college_login < backend/database/schema.sql
```

## 📚 Documentation Commands

```bash
# Generate API documentation (if using tools)
npm run docs

# View README in terminal
cat README.md

# Search for specific info
grep -r "JWT" .
```

---

**Pro Tip**: Bookmark this file! You'll use these commands frequently during development and testing.
