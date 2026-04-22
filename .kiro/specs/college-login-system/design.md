# Design Document: College Login System

## Overview

The College Login System is a full-stack web application providing secure user authentication with persistent data storage. The system follows a three-tier architecture with a React frontend, Node.js/Express backend API, and PostgreSQL database.

### Technology Stack

**Frontend:**
- React 18.x with functional components and hooks
- React Router for navigation
- Axios for HTTP requests
- CSS Modules or Tailwind CSS for styling

**Backend:**
- Node.js 18.x LTS
- Express.js 4.x for API routing
- bcrypt for password hashing
- jsonwebtoken (JWT) for session management
- pg (node-postgres) for PostgreSQL connectivity
- cors for cross-origin resource sharing
- dotenv for environment configuration

**Database:**
- PostgreSQL 14.x or higher
- Single database with users table

**Deployment:**
- Render platform for hosting
- Separate services for frontend (static site) and backend (web service)
- Render-managed PostgreSQL database

### Design Goals

1. **Security First**: Implement industry-standard password hashing and JWT-based authentication
2. **Simplicity**: Minimal dependencies, clear separation of concerns
3. **Deployability**: Configuration optimized for Render platform
4. **Maintainability**: Clean code structure with proper error handling

## Architecture

### System Architecture

The system follows a client-server architecture with three main components:

```mermaid
graph TB
    User[User Browser]
    Frontend[React Frontend<br/>Static Site]
    Backend[Express Backend API<br/>Web Service]
    Database[(PostgreSQL Database)]
    
    User -->|HTTPS| Frontend
    Frontend -->|HTTPS/JSON| Backend
    Backend -->|SQL| Database
    
    subgraph Render Platform
        Frontend
        Backend
        Database
    end
```

### Component Interactions

**Registration Flow:**
1. User submits registration form (username, password)
2. Frontend validates input and sends POST to `/api/register`
3. Backend validates input, hashes password with bcrypt
4. Backend inserts user record into database
5. Backend returns success response
6. Frontend displays success message

**Login Flow:**
1. User submits login form (username, password)
2. Frontend sends POST to `/api/login`
3. Backend retrieves user by username from database
4. Backend compares submitted password with stored hash using bcrypt
5. Backend generates JWT token with user ID payload
6. Backend returns JWT token to frontend
7. Frontend stores token (localStorage or memory)
8. Frontend redirects to dashboard

**Authenticated Request Flow:**
1. Frontend includes JWT token in Authorization header
2. Backend validates JWT token
3. Backend extracts user ID from token
4. Backend processes request and returns response

### Security Architecture

**Password Security:**
- Passwords hashed using bcrypt with automatic salt generation
- Minimum 10 rounds for bcrypt (configurable via environment)
- Plain text passwords never stored or logged
- Constant-time comparison via bcrypt.compare()

**Session Security:**
- JWT tokens with HS256 algorithm
- Token payload contains user ID and expiration
- Token expiration: 24 hours (configurable)
- Tokens validated on every protected endpoint

**Transport Security:**
- HTTPS enforced in production (Render provides SSL)
- CORS configured to allow only frontend domain
- Secure headers (helmet middleware recommended)

## Components and Interfaces

### Frontend Components

**1. App Component**
- Root component managing routing
- Handles authentication state
- Provides protected route wrapper

**2. LoginForm Component**
- Input fields: username, password
- Client-side validation
- Calls `/api/login` endpoint
- Stores JWT token on success

**3. RegisterForm Component**
- Input fields: username, password
- Client-side validation (length requirements)
- Calls `/api/register` endpoint
- Redirects to login on success

**4. Dashboard Component**
- Protected route requiring authentication
- Displays user information
- Calls `/api/user` endpoint to fetch user data

**5. AuthService Module**
- Handles API calls for authentication
- Manages JWT token storage
- Provides token validation utilities

### Backend API Endpoints

**POST /api/register**
- **Purpose**: Create new user account
- **Request Body**:
  ```json
  {
    "username": "string (3-50 chars, alphanumeric + underscore)",
    "password": "string (8-128 chars)"
  }
  ```
- **Success Response** (201 Created):
  ```json
  {
    "message": "User registered successfully",
    "userId": "integer"
  }
  ```
- **Error Responses**:
  - 400: Invalid input (missing fields, validation failure)
  - 409: Username already exists
  - 500: Server error

**POST /api/login**
- **Purpose**: Authenticate user and return JWT token
- **Request Body**:
  ```json
  {
    "username": "string",
    "password": "string"
  }
  ```
- **Success Response** (200 OK):
  ```json
  {
    "token": "string (JWT)",
    "user": {
      "id": "integer",
      "username": "string"
    }
  }
  ```
- **Error Responses**:
  - 400: Invalid input
  - 401: Invalid credentials
  - 500: Server error

**GET /api/user**
- **Purpose**: Retrieve authenticated user information
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`
- **Success Response** (200 OK):
  ```json
  {
    "id": "integer",
    "username": "string",
    "createdAt": "ISO 8601 timestamp"
  }
  ```
- **Error Responses**:
  - 401: Missing or invalid token
  - 404: User not found
  - 500: Server error

**GET /health**
- **Purpose**: Health check endpoint for monitoring
- **Success Response** (200 OK):
  ```json
  {
    "status": "healthy",
    "database": "connected"
  }
  ```
- **Error Response** (503 Service Unavailable):
  ```json
  {
    "status": "unhealthy",
    "database": "disconnected"
  }
  ```

### Backend Modules

**1. Authentication Middleware**
- Validates JWT token from Authorization header
- Extracts user ID from token payload
- Attaches user ID to request object
- Returns 401 if token invalid or missing

**2. Validation Middleware**
- Validates request body structure
- Enforces username/password requirements
- Sanitizes input (trim whitespace)
- Returns 400 with field-specific errors

**3. Database Service**
- Manages PostgreSQL connection pool
- Provides user CRUD operations
- Handles connection errors gracefully
- Uses parameterized queries to prevent SQL injection

**4. Password Service**
- Hashes passwords using bcrypt
- Verifies passwords against hashes
- Configurable salt rounds

**5. Token Service**
- Generates JWT tokens
- Validates JWT tokens
- Extracts payload from tokens

## Data Models

### Database Schema

**users table:**

| Column        | Type                        | Constraints                          |
|---------------|-----------------------------|--------------------------------------|
| id            | SERIAL (auto-increment)     | PRIMARY KEY                          |
| username      | VARCHAR(50)                 | NOT NULL, UNIQUE                     |
| password_hash | VARCHAR(255)                | NOT NULL                             |
| created_at    | TIMESTAMP WITH TIME ZONE    | NOT NULL, DEFAULT CURRENT_TIMESTAMP  |

**SQL Schema Definition:**
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_username ON users(username);
```

### Data Transfer Objects

**User DTO (returned to frontend):**
```typescript
interface UserDTO {
  id: number;
  username: string;
  createdAt: string; // ISO 8601 format
}
```

**JWT Payload:**
```typescript
interface JWTPayload {
  userId: number;
  iat: number; // issued at
  exp: number; // expiration
}
```

### Environment Configuration

**Backend Environment Variables:**
```
PORT=5000
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=<random-secret-key>
JWT_EXPIRATION=24h
BCRYPT_ROUNDS=10
FRONTEND_URL=https://frontend-domain.com
NODE_ENV=production
```

**Frontend Environment Variables:**
```
REACT_APP_API_URL=https://backend-domain.com
```

## Deployment Architecture

### Render Configuration

**Backend Web Service:**
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: Node 18
- Auto-deploy from main branch
- Environment variables configured in Render dashboard

**Frontend Static Site:**
- Build Command: `npm run build`
- Publish Directory: `build`
- Auto-deploy from main branch
- Environment variables configured in Render dashboard

**PostgreSQL Database:**
- Render-managed PostgreSQL instance
- Connection string provided via DATABASE_URL environment variable
- Automatic backups enabled

**Service Dependencies:**
- Backend depends on Database (connection required)
- Frontend communicates with Backend via HTTPS

### Deployment Flow

1. Code pushed to Git repository
2. Render detects changes and triggers build
3. Database migrations run (if applicable)
4. Backend service builds and starts
5. Frontend builds static assets
6. Services become available at assigned URLs


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: User Registration Round-Trip

*For any* valid username and password, creating a user and then retrieving that user by username SHALL return matching user data (username matches, password_hash exists, created_at is set).

**Validates: Requirements 1.1, 3.1, 3.3**

### Property 2: Username Uniqueness Enforcement

*For any* username, after successfully creating a user with that username, attempting to create another user with the same username SHALL fail with a 409 error.

**Validates: Requirements 1.2, 7.2, 15.2**

### Property 3: Password Hashing Security

*For any* password, when a user is created, the stored password_hash SHALL NOT equal the plain text password.

**Validates: Requirements 1.4, 8.1**

### Property 4: Registration Success Response

*For any* valid registration data (username 3-50 chars alphanumeric/underscore, password 8-128 chars), the registration endpoint SHALL return a 201 status code with a success message.

**Validates: Requirements 1.5**

### Property 5: Authentication with Valid Credentials

*For any* registered user, submitting correct credentials to the login endpoint SHALL return a 200 status code with a valid JWT token and user information.

**Validates: Requirements 2.1, 2.2, 3.2, 4.1, 4.2**

### Property 6: Authentication Rejection with Invalid Credentials

*For any* registered user and any incorrect password, submitting those credentials to the login endpoint SHALL return a 401 status code.

**Validates: Requirements 2.3**

### Property 7: JWT Token Authorization

*For any* valid JWT token obtained from successful login, requests to protected endpoints (e.g., /api/user) with that token in the Authorization header SHALL return a 200 status code with user data.

**Validates: Requirements 4.4**

### Property 8: JWT Token Rejection

*For any* invalid, malformed, or expired JWT token, requests to protected endpoints SHALL return a 401 status code.

**Validates: Requirements 4.5**

### Property 9: Request Validation

*For any* malformed request body (missing required fields, invalid field types), the API endpoint SHALL return a 400 status code with field-specific error messages.

**Validates: Requirements 6.4, 11.2**

### Property 10: JSON Response Format

*For any* API endpoint response (success or error), the Content-Type header SHALL be "application/json" and the response body SHALL be valid JSON.

**Validates: Requirements 6.7**

### Property 11: Unique User IDs

*For any* set of created users, all user IDs SHALL be unique and auto-incrementing integers.

**Validates: Requirements 7.3, 15.4**

### Property 12: Automatic Timestamp Generation

*For any* created user, the created_at timestamp SHALL be set automatically and SHALL be within 1 second of the current time at creation.

**Validates: Requirements 7.4, 15.3**

### Property 13: Bcrypt Hash Format and Salt

*For any* password, hashing it twice SHALL produce two different hashes (proving unique salts), and both hashes SHALL match the bcrypt format pattern ($2[aby]$\d{2}$[./A-Za-z0-9]{53}).

**Validates: Requirements 8.2, 8.4**

### Property 14: Password Hashing Round-Trip

*For any* valid password, hashing the password and then verifying the original password against that hash SHALL return true.

**Validates: Requirements 14.1**

### Property 15: Wrong Password Rejection

*For any* valid password and any different password, hashing the first password and then verifying the second password against that hash SHALL return false.

**Validates: Requirements 14.2**

### Property 16: Multiple Hash Verification

*For any* valid password, creating multiple different hashes of that password SHALL result in all hashes successfully verifying against the original password.

**Validates: Requirements 14.3, 14.4**

### Property 17: Username Validation

*For any* username containing characters other than alphanumeric and underscore, the registration/login endpoint SHALL return a 400 status code with a validation error.

**Validates: Requirements 11.1**

### Property 18: Username Whitespace Trimming

*For any* username with leading or trailing whitespace, the API SHALL trim the whitespace before processing, and the stored username SHALL not contain leading or trailing whitespace.

**Validates: Requirements 11.3**

### Property 19: SQL Injection Prevention

*For any* input containing SQL injection attempts (e.g., "'; DROP TABLE users; --"), the API SHALL safely handle the input without executing SQL commands, and the input SHALL be treated as literal data.

**Validates: Requirements 11.6**

### Property 20: Error Message Security

*For any* error response, the response body SHALL NOT contain password values in plain text.

**Validates: Requirements 8.6**

### Property 21: Generic Error Messages

*For any* internal server error (500), the response message SHALL be generic and SHALL NOT expose stack traces, database details, or internal implementation details.

**Validates: Requirements 10.3**

## Error Handling

### Error Categories

**1. Validation Errors (400 Bad Request)**
- Missing required fields (username, password)
- Invalid field formats (username with special chars, password too short)
- Field length violations (username > 50 chars, password > 128 chars)
- Response includes field-specific error messages

**2. Authentication Errors (401 Unauthorized)**
- Invalid credentials (wrong username or password)
- Missing JWT token
- Invalid JWT token (malformed, expired, wrong signature)
- Response includes generic error message (no details about which field is wrong)

**3. Conflict Errors (409 Conflict)**
- Username already exists during registration
- Response includes clear message about username being taken

**4. Not Found Errors (404 Not Found)**
- User not found when retrieving by ID
- Endpoint not found

**5. Server Errors (500 Internal Server Error)**
- Database connection failures
- Unexpected exceptions
- Response includes generic error message without internal details

**6. Service Unavailable (503 Service Unavailable)**
- Database unreachable (health check)
- Service dependencies unavailable

### Error Handling Strategy

**Backend Error Handling:**
1. **Try-Catch Blocks**: Wrap all async operations in try-catch
2. **Error Middleware**: Express error handling middleware catches all errors
3. **Error Logging**: Log all errors with stack traces (server-side only)
4. **Error Sanitization**: Remove sensitive data before sending to client
5. **Consistent Format**: All errors follow same JSON structure:
   ```json
   {
     "error": "Error message",
     "details": ["field-specific errors"] // optional
   }
   ```

**Frontend Error Handling:**
1. **API Error Interceptor**: Axios interceptor catches all API errors
2. **User-Friendly Messages**: Convert technical errors to readable messages
3. **Error Display**: Show errors in UI (toast notifications or inline)
4. **Retry Logic**: Implement retry for transient failures (optional)
5. **Fallback UI**: Display fallback content when data fetch fails

**Database Error Handling:**
1. **Connection Pool**: Use connection pooling to handle connection failures
2. **Retry Logic**: Retry failed queries with exponential backoff
3. **Graceful Degradation**: Return 503 when database unavailable
4. **Query Timeouts**: Set reasonable timeouts for all queries

### Logging Strategy

**What to Log:**
- All authentication attempts (success and failure) with username and timestamp
- All API requests with method, path, status code, and response time
- All database errors with query context (no sensitive data)
- All unexpected errors with full stack trace
- Application startup and shutdown events

**What NOT to Log:**
- Plain text passwords
- JWT tokens
- Full request bodies containing passwords
- Database connection strings with credentials

**Log Levels:**
- ERROR: Authentication failures, database errors, unexpected exceptions
- WARN: Validation failures, rate limit hits
- INFO: Successful authentication, user registration, API requests
- DEBUG: Detailed request/response data (development only)

## Testing Strategy

### Testing Approach

The College Login System requires a dual testing approach combining property-based testing for core logic with example-based testing for specific scenarios and integration testing for external dependencies.

### Property-Based Testing

**Library Selection:**
- **Backend**: Use `fast-check` for Node.js property-based testing
- **Minimum Iterations**: 100 runs per property test
- **Test Organization**: Group property tests by feature area (auth, validation, database)

**Property Test Implementation:**

Each correctness property defined above SHALL be implemented as a property-based test with the following structure:

```javascript
// Example property test structure
import fc from 'fast-check';

describe('Property: User Registration Round-Trip', () => {
  it('Feature: college-login-system, Property 1: For any valid username and password, creating a user and then retrieving that user by username SHALL return matching user data', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 3, maxLength: 50 }).filter(isValidUsername),
        fc.string({ minLength: 8, maxLength: 128 }),
        async (username, password) => {
          // Test implementation
          const userId = await createUser(username, password);
          const retrieved = await getUserByUsername(username);
          
          expect(retrieved.username).toBe(username);
          expect(retrieved.password_hash).toBeDefined();
          expect(retrieved.created_at).toBeDefined();
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

**Property Test Tag Format:**
Each property test MUST include a comment or test name following this format:
```
Feature: college-login-system, Property {number}: {property text}
```

**Generators:**

Custom generators SHALL be created for:
- Valid usernames (3-50 chars, alphanumeric + underscore)
- Invalid usernames (special chars, too short, too long)
- Valid passwords (8-128 chars)
- Invalid passwords (too short, too long)
- SQL injection strings
- JWT tokens (valid, expired, malformed)
- User objects with all fields

### Unit Testing

**Unit Test Focus:**
- Specific examples demonstrating correct behavior
- Edge cases not easily covered by property tests
- Error conditions with specific error messages
- UI component behavior (frontend)
- Middleware behavior (backend)

**Unit Test Coverage:**

**Backend Unit Tests:**
- Password hashing service (bcrypt wrapper)
- JWT token service (generation and validation)
- Validation middleware (specific validation rules)
- Authentication middleware (token extraction and validation)
- Database service methods (with mocked database)
- Error handling middleware

**Frontend Unit Tests:**
- LoginForm component (form submission, validation)
- RegisterForm component (form submission, validation)
- AuthService module (API calls with mocked axios)
- Protected route wrapper (redirect logic)
- Error display components

**Example Unit Test:**
```javascript
describe('Password Service', () => {
  it('should reject passwords shorter than 8 characters', async () => {
    const shortPassword = 'abc123';
    await expect(hashPassword(shortPassword)).rejects.toThrow('Password must be at least 8 characters');
  });
  
  it('should hash password with bcrypt format', async () => {
    const password = 'validPassword123';
    const hash = await hashPassword(password);
    expect(hash).toMatch(/^\$2[aby]\$\d{2}\$/);
  });
});
```

### Integration Testing

**Integration Test Focus:**
- End-to-end API flows with real database
- Database connection and query execution
- JWT token flow across multiple requests
- CORS configuration
- Error handling with real dependencies

**Integration Test Setup:**
- Use test database (separate from development/production)
- Reset database state before each test
- Use real PostgreSQL instance (Docker container for CI/CD)
- Test with real HTTP requests (supertest library)

**Integration Test Coverage:**

1. **Registration Flow**:
   - POST /api/register → verify user in database → verify response

2. **Login Flow**:
   - Create user → POST /api/login → verify JWT token → verify response

3. **Authenticated Request Flow**:
   - Create user → login → GET /api/user with token → verify user data

4. **Error Scenarios**:
   - Database connection failure → verify 503 response
   - Duplicate username → verify 409 response
   - Invalid credentials → verify 401 response

5. **Health Check**:
   - GET /health with database connected → verify 200
   - GET /health with database disconnected → verify 503

**Example Integration Test:**
```javascript
describe('POST /api/register', () => {
  it('should create user and return 201', async () => {
    const response = await request(app)
      .post('/api/register')
      .send({ username: 'testuser', password: 'password123' });
    
    expect(response.status).toBe(201);
    expect(response.body.message).toBe('User registered successfully');
    
    // Verify user in database
    const user = await db.query('SELECT * FROM users WHERE username = $1', ['testuser']);
    expect(user.rows).toHaveLength(1);
  });
});
```

### Frontend Testing

**Frontend Test Types:**

1. **Component Tests** (React Testing Library):
   - Render components with various props
   - Simulate user interactions (form input, button clicks)
   - Verify UI updates and navigation
   - Mock API calls

2. **Integration Tests** (Cypress or Playwright):
   - Full user flows (register → login → dashboard)
   - Form validation and error display
   - Navigation between pages
   - API integration with mock backend

**Example Frontend Test:**
```javascript
describe('LoginForm', () => {
  it('should display error message on failed login', async () => {
    // Mock failed login API call
    axios.post.mockRejectedValue({ response: { status: 401, data: { error: 'Invalid credentials' } } });
    
    render(<LoginForm />);
    
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrongpassword' } });
    fireEvent.click(screen.getByText('Login'));
    
    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });
});
```

### Test Environment Setup

**Backend Test Environment:**
```javascript
// test-setup.js
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/college_login_test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.JWT_EXPIRATION = '1h';
process.env.BCRYPT_ROUNDS = '4'; // Lower rounds for faster tests
```

**Database Test Setup:**
```javascript
// Before all tests
beforeAll(async () => {
  await db.connect();
  await db.query('CREATE TABLE IF NOT EXISTS users (...)');
});

// Before each test
beforeEach(async () => {
  await db.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
});

// After all tests
afterAll(async () => {
  await db.end();
});
```

### Test Coverage Goals

- **Overall Code Coverage**: Minimum 80%
- **Critical Paths**: 100% coverage (authentication, password hashing, database operations)
- **Property Tests**: All 21 correctness properties implemented
- **Integration Tests**: All API endpoints covered
- **Frontend Tests**: All user-facing components covered

### Continuous Integration

**CI Pipeline:**
1. Run linter (ESLint)
2. Run unit tests (Jest)
3. Run property-based tests (fast-check)
4. Run integration tests (with Docker PostgreSQL)
5. Generate coverage report
6. Fail build if coverage < 80%

**Test Execution Order:**
1. Unit tests (fastest, no dependencies)
2. Property-based tests (moderate speed, no external dependencies)
3. Integration tests (slowest, requires database)

