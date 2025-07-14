# Authentication Setup Guide

This guide explains how to set up user authentication for the Cookify application.

## Features

- ✅ User registration with email/password
- ✅ User login with JWT tokens
- ✅ User profile management with avatar upload
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ File upload for user avatars
- ✅ User data stored in both PostgreSQL and JSON files

## Environment Variables

Create a `.env` file in the Backend directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
PG_HOST=localhost
PG_PORT=5432
PG_DATABASE=cookify
PG_USER=postgres
PG_PASSWORD=password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Spoonacular API Configuration
SPOONACULAR_API_KEY=your_spoonacular_api_key_here
SPOONACULAR_BASE_URL=https://api.spoonacular.com

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register a new user
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST /api/auth/login
Login user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /api/auth/profile
Get current user profile (requires authentication)

#### PUT /api/auth/profile
Update user profile (requires authentication)
```json
{
  "bio": "I love cooking!",
  "dietaryPreference": "vegetarian"
}
```

## File Structure

```
Backend/
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   └── upload.js        # File upload middleware
├── controller/
│   └── authController.js # Authentication controller
├── routes/
│   └── authRoutes.js    # Authentication routes
├── services/
│   └── databaseService.js # Database operations
├── models/
│   ├── User.js          # User model
│   ├── UserProfile.js   # User profile model
│   └── index.js         # Model associations
└── uploads/
    └── avatars/         # User avatar storage
```

## Frontend Integration

The frontend includes:

- **Login Page** (`/login`) - User login form
- **Register Page** (`/register`) - User registration form
- **Profile Page** (`/profile`) - User profile management
- **AuthService** - Authentication service for API calls
- **Protected Routes** - Routes that require authentication

## Usage

### 1. Start the Backend Server
```bash
cd Backend
npm run dev
```

### 2. Start the Frontend
```bash
cd cookify-frontend
npm start
```

### 3. Register a New User
- Navigate to `/register`
- Fill in username, email, and password
- Submit the form

### 4. Login
- Navigate to `/login`
- Enter email and password
- Submit the form

### 5. Manage Profile
- Navigate to `/profile`
- Edit bio and dietary preferences
- Upload avatar image
- Save changes

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt
- **JWT Tokens**: Secure authentication tokens
- **File Upload Validation**: Only image files allowed
- **Input Validation**: Form validation on both frontend and backend
- **CORS Protection**: Configured CORS for security

## Data Storage

### Database (PostgreSQL)
- User accounts and authentication data
- User profiles and preferences
- Relationships between users and other entities

### JSON Files
- User session data for quick access
- Token storage for authentication
- Backup user information

## Testing

Test the authentication system:

1. **Register a new user**
2. **Login with credentials**
3. **Access protected routes**
4. **Update profile information**
5. **Upload avatar image**
6. **Logout and verify session is cleared**

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure PostgreSQL is running
2. **File Upload**: Check uploads/avatars directory exists
3. **CORS Errors**: Verify CORS_ORIGIN in .env
4. **JWT Errors**: Check JWT_SECRET is set
5. **Port Conflicts**: Ensure ports 5000 and 3000 are available

### Error Messages

- "User already exists" - Email is already registered
- "Invalid credentials" - Wrong email or password
- "Token is not valid" - JWT token expired or invalid
- "No token provided" - Missing Authorization header 