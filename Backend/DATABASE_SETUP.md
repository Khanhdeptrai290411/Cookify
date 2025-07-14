# Database Setup Guide

This guide will help you set up PostgreSQL database for the Cookify application.

## Prerequisites

1. PostgreSQL installed and running on your system
2. Node.js and npm installed
3. All required npm packages installed (`npm install`)

## Database Configuration

### 1. Create Database and Schema

Run the following SQL commands in your PostgreSQL client (psql, pgAdmin, etc.):

```sql
-- Create database (if not exists)
CREATE DATABASE cookify;

-- Connect to the database
\c cookify;

-- Create schema
CREATE SCHEMA IF NOT EXISTS cookify;
SET search_path TO cookify;

-- Create tables (your existing schema)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_profiles (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    avatar_url TEXT,
    bio TEXT,
    dietary_preference TEXT
);

CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    cook_time INT,
    servings INT,
    diet_type TEXT
);

CREATE TABLE favorites (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    recipe_id INT REFERENCES recipes(id),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ratings (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    recipe_id INT REFERENCES recipes(id),
    score INT CHECK (score >= 0 AND score <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE blog_posts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    title TEXT NOT NULL,
    content TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    blog_post_id INT REFERENCES blog_posts(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id),
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE likes (
    id SERIAL PRIMARY KEY,
    blog_post_id INT REFERENCES blog_posts(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id),
    liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE saved_posts (
    id SERIAL PRIMARY KEY,
    blog_post_id INT REFERENCES blog_posts(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id),
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Environment Variables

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

# Spoonacular API Configuration
SPOONACULAR_API_KEY=your_spoonacular_api_key_here
SPOONACULAR_BASE_URL=https://api.spoonacular.com

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Important:** Replace `your_spoonacular_api_key_here` with your actual Spoonacular API key.

### 3. Test Database Connection

Run the database test script to verify everything is working:

```bash
cd Backend
node test-database.js
```

You should see output like:
```
🧪 Testing Database Connection...

1. Testing database connection...
✅ Database connection successful

2. Syncing database...
✅ Database synced successfully

3. Testing database service...
✅ Database service is working

4. Testing user creation...
✅ User created successfully: 1
✅ User found successfully

🎉 Database test completed successfully!
```

### 4. Start the Server

Once the database test passes, you can start the server:

```bash
npm run dev
```

The server will automatically:
- Connect to the database
- Sync the models with the database schema
- Start the API server

## Troubleshooting

### Common Issues

1. **Connection refused**: Make sure PostgreSQL is running
2. **Authentication failed**: Check your username and password in the .env file
3. **Database does not exist**: Create the database first
4. **Schema not found**: Make sure the schema is created and search_path is set

### Useful Commands

```bash
# Test database connection
node test-database.js

# Start server in development mode
npm run dev

# Start server in production mode
npm start
```

## Database Models

The application uses Sequelize ORM with the following models:

- **User**: User accounts and authentication
- **UserProfile**: Extended user information
- **Recipe**: Recipe data
- **Favorite**: User's favorite recipes
- **Rating**: Recipe ratings and reviews
- **BlogPost**: Blog posts
- **Comment**: Comments on blog posts
- **Like**: Likes on blog posts
- **SavedPost**: Saved blog posts

All models are automatically synced with the database when the server starts. 