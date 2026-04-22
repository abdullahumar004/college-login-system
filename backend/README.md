# College Login System - Backend

Backend API for the College Login System with secure user authentication.

## Technology Stack

- Node.js 18.x
- Express.js 4.x
- PostgreSQL 14.x
- bcrypt for password hashing
- JWT for session management

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Set up the database:
```bash
# Create PostgreSQL database
createdb college_login

# Run schema initialization (see database/schema.sql)
psql college_login < database/schema.sql
```

4. Start the development server:
```bash
npm run dev
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests with coverage
- `npm run test:watch` - Run tests in watch mode

## API Endpoints

- `POST /api/register` - Register new user
- `POST /api/login` - Authenticate user
- `GET /api/user` - Get authenticated user data
- `GET /health` - Health check endpoint

## Environment Variables

See `.env.example` for required configuration.
