require('dotenv').config();
const { testConnection, syncDatabase } = require('./database/connection');
const DatabaseService = require('./services/databaseService');

async function testDatabase() {
  console.log('🧪 Testing Database Connection...\n');

  try {
    // Test connection
    console.log('1. Testing database connection...');
    const connected = await testConnection();
    if (!connected) {
      console.error('❌ Database connection failed');
      return;
    }
    console.log('✅ Database connection successful\n');

    // Sync database
    console.log('2. Syncing database...');
    await syncDatabase(false);
    console.log('✅ Database synced successfully\n');

    // Test database service
    console.log('3. Testing database service...');
    const healthCheck = await DatabaseService.healthCheck();
    if (healthCheck.success) {
      console.log('✅ Database service is working\n');
    } else {
      console.error('❌ Database service failed:', healthCheck.error);
    }

    // Test creating a user
    console.log('4. Testing user creation...');
    const testUser = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'hashedpassword123'
    };

    const userResult = await DatabaseService.createUser(testUser);
    if (userResult.success) {
      console.log('✅ User created successfully:', userResult.data.id);
      
      // Test finding user
      const foundUser = await DatabaseService.findUserByEmail('test@example.com');
      if (foundUser.success) {
        console.log('✅ User found successfully');
      } else {
        console.error('❌ User not found:', foundUser.error);
      }
    } else {
      console.error('❌ User creation failed:', userResult.error);
    }

    console.log('\n🎉 Database test completed successfully!');

  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    process.exit(0);
  }
}

testDatabase(); 