# Quick Start Guide

Get your College Login System running in 5 minutes!

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### 2. Setup Database

```bash
# Create database
createdb college_login

# Run schema
psql college_login < backend/database/schema.sql
```

### 3. Configure Environment

**Backend** - Create `backend/.env`:
```env
PORT=5000
DATABASE_URL=postgresql://localhost:5432/college_login
JWT_SECRET=my-secret-key-for-development
JWT_EXPIRATION=24h
BCRYPT_ROUNDS=10
FRONTEND_URL=http://localhost:5173
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```

### 4. Start Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Test It Out!

1. Open http://localhost:5173
2. Click "Register here"
3. Create account: username `testuser`, password `password123`
4. Login with your credentials
5. See your dashboard! 🎉

## 📱 What You Can Do

- **Register**: Create new user accounts
- **Login**: Authenticate with username/password
- **Dashboard**: View your user information
- **Logout**: End your session

## 🔧 Troubleshooting

**Database error?**
```bash
# Make sure PostgreSQL is running
brew services start postgresql  # Mac
sudo service postgresql start   # Linux
```

**Port already in use?**
- Change PORT in backend/.env
- Update VITE_API_URL in frontend/.env

**CORS error?**
- Verify FRONTEND_URL in backend/.env matches frontend URL

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for Render deployment
- Check API endpoints at http://localhost:5000/health

## 🎓 For Your Assignment

This project includes:
- ✅ Full-stack application (React + Node.js)
- ✅ User login functionality
- ✅ Database integration (PostgreSQL)
- ✅ Data persistence
- ✅ Ready for Render deployment
- ✅ Professional documentation

Good luck with your assignment! 🚀
