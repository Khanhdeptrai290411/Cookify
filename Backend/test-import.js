console.log('Testing imports...');

try {
  console.log('1. Testing config import...');
  const config = require('./config/config');
  console.log('✅ Config imported successfully');
  console.log('API Key:', config.spoonacularApiKey ? 'Present' : 'Missing');
  console.log('Base URL:', config.spoonacularBaseUrl);
} catch (e) {
  console.log('❌ Config import error:', e.message);
}

try {
  console.log('2. Testing service import...');
  const service = require('./services/spoonacularService');
  console.log('✅ Service imported successfully');
} catch (e) {
  console.log('❌ Service import error:', e.message);
}

try {
  console.log('3. Testing controller import...');
  const controller = require('./controller/recipeController');
  console.log('✅ Controller imported successfully');
} catch (e) {
  console.log('❌ Controller import error:', e.message);
}

try {
  console.log('4. Testing routes import...');
  const routes = require('./routes/recipeRoutes');
  console.log('✅ Routes imported successfully');
} catch (e) {
  console.log('❌ Routes import error:', e.message);
}

console.log('Import test completed.'); 