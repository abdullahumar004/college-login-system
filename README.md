# College Login System

A full-stack web application with secure user authentication, built for a college assignment. Features user registration, login, and data persistence with deployment to Render.

## 🚀 Features

- **User Registration**: Create new accounts with username and password
- **User Login**: Authenticate with secure JWT tokens
- **Data Persistence**: User data stored in PostgreSQL database
- **Protected Routes**: Dashboard accessible only to authenticated users
- **Secure Password Storage**: Bcrypt hashing with salt
- **Session Management**: JWT-based authentication
- **Responsive Design**: Mobile-friendly UI
- **Production Ready**: Configured for Render deployment

## 🛠️ Technology Stack

### Backend
- **Node.js** 18.x - JavaScript runtime
- **Express.js** 4.x - Web framework
- **PostgreSQL** 14.x - Database
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing

### Frontend
- **React** 19.x - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool

### Deployment
- **Render** - Cloud hosting platform
- **PostgreSQL** - Managed database service

## 📋 Prerequisites

- Node.js 18.x or higher
- PostgreSQL 14.x or higher
- npm or yarn package manager

## 🔧 Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd college-login-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend directory:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/college_login
JWT_SECRET=your-secret-key-change-this
JWT_EXPIRATION=24h
BCRYPT_ROUNDS=10
FRONTEND_URL=http://localhost:5173
```

### 3. Database Setup

Create PostgreSQL database:

```bash
createdb college_login
```

Run schema initialization:

```bash
psql college_login < backend/database/schema.sql
```

### 4. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file in frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

### 5. Start Development Servers

**Backend** (in backend directory):
```bash
npm run dev
```

**Frontend** (in frontend directory):
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📡 API Endpoints

### Authentication

**POST /api/register**
- Register a new user
- Body: `{ "username": "string", "password": "string" }`
- Response: `{ "message": "User registered successfully", "userId": number }`

**POST /api/login**
- Authenticate user
- Body: `{ "username": "string", "password": "string" }`
- Response: `{ "token": "string", "user": { "id": number, "username": "string" } }`

### User

**GET /api/user**
- Get authenticated user data
- Headers: `Authorization: Bearer <token>`
- Response: `{ "id": number, "username": "string", "createdAt": "string" }`

### Health

**GET /health**
- Health check endpoint
- Response: `{ "status": "healthy", "database": "connected" }`

## 🚀 Deployment to Render

### Option 1: Using render.yaml (Recommended)

1. Push your code to GitHub
2. Connect your repository to Render
3. Render will automatically detect `render.yaml` and create all services
4. Set environment variables in Render dashboard if needed

### Option 2: Manual Setup

#### Backend Service

1. Create new Web Service on Render
2. Connect your repository
3. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment**: Node
4. Add environment variables:
   - `NODE_ENV=production`
   - `JWT_SECRET=<generate-random-secret>`
   - `JWT_EXPIRATION=24h`
   - `BCRYPT_ROUNDS=10`
   - `FRONTEND_URL=<your-frontend-url>`
   - `DATABASE_URL=<from-render-database>`

#### Frontend Service

1. Create new Static Site on Render
2. Connect your repository
3. Configure:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
4. Add environment variable:
   - `VITE_API_URL=<your-backend-url>`

#### Database

1. Create PostgreSQL database on Render
2. Copy connection string to backend `DATABASE_URL`
3. Run initialization script:
   ```bash
   psql <DATABASE_URL> < backend/database/init.sql
   ```

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 📁 Project Structure

```
college-login-system/
├── backend/
│   ├── src/
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   └── server.js        # Entry point
│   ├── database/
│   │   ├── schema.sql       # Database schema
│   │   └── init.sql         # Initialization script
│   ├── .env.example         # Environment template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── .env.example         # Environment template
│   └── package.json
├── render.yaml              # Render deployment config
└── README.md
```

## 🔒 Security Features

- **Password Hashing**: Bcrypt with configurable rounds
- **JWT Authentication**: Secure token-based sessions
- **Input Validation**: Server-side and client-side validation
- **SQL Injection Prevention**: Parameterized queries
- **CORS Configuration**: Restricted origins
- **Error Sanitization**: No sensitive data in error messages

## 📝 Environment Variables

### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| DATABASE_URL | PostgreSQL connection string | Required |
| JWT_SECRET | Secret key for JWT | Required |
| JWT_EXPIRATION | Token expiration time | 24h |
| BCRYPT_ROUNDS | Password hashing rounds | 10 |
| FRONTEND_URL | Frontend URL for CORS | Required |

### Frontend

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000 |

## 🐛 Troubleshooting

### Database Connection Issues

- Verify DATABASE_URL is correct
- Check PostgreSQL is running
- Ensure database exists

### CORS Errors

- Verify FRONTEND_URL in backend .env
- Check VITE_API_URL in frontend .env
- Ensure both services are running

### Authentication Issues

- Check JWT_SECRET is set
- Verify token is being sent in Authorization header
- Check token hasn't expired

## 📄 License

This project is created for educational purposes as a college assignment.

## 👨‍💻 Author

Created as a college assignment project.

## 🙏 Acknowledgments

- Built with modern web technologies
- Follows security best practices
- Designed for easy deployment to Render
