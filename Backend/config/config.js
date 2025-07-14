require('dotenv').config();

const config = {
  // Server Configuration
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Spoonacular API Configuration
  spoonacularApiKey: process.env.SPOONACULAR_API_KEY,
  spoonacularBaseUrl: process.env.SPOONACULAR_BASE_URL || 'https://api.spoonacular.com',
  
  // CORS Configuration
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // Rate Limiting
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  
  // JWT Configuration
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  
  // Database Configuration
  database: {
    host: process.env.PG_HOST || 'localhost',
    port: process.env.PG_PORT || 5432,
    database: process.env.PG_DATABASE || 'cookify',
    username: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD || 'password',
    dialect: 'postgres',
    schema: 'cookify',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
};

// Validate required environment variables
if (!config.spoonacularApiKey) {
  console.error('❌ SPOONACULAR_API_KEY is required in environment variables');
  process.exit(1);
}

module.exports = config; 