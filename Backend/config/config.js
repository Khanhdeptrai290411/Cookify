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
};

// Validate required environment variables
if (!config.spoonacularApiKey) {
  console.error('❌ SPOONACULAR_API_KEY is required in environment variables');
  process.exit(1);
}

module.exports = config; 