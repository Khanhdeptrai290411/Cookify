const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const DatabaseService = require('../services/databaseService');

class AuthController {
  // Register new user
  static async register(req, res) {
    try {
      const { username, email, password } = req.body;

      // Validate input
      if (!username || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Please provide username, email and password'
        });
      }

      // Check if user already exists
      const existingUser = await DatabaseService.findUserByEmail(email);
      if (existingUser.success && existingUser.data) {
        return res.status(400).json({
          success: false,
          message: 'User already exists with this email'
        });
      }

      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create user
      const userData = {
        username,
        email,
        password: hashedPassword
      };

      const result = await DatabaseService.createUser(userData);
      
      if (!result.success) {
        return res.status(500).json({
          success: false,
          message: 'Error creating user',
          error: result.error
        });
      }

      // Create user profile
      const profileData = {
        userId: result.data.id,
        avatarUrl: null,
        bio: '',
        dietaryPreference: ''
      };

      await DatabaseService.createUserProfile(profileData);

      // Generate JWT token
      const token = jwt.sign(
        { 
          id: result.data.id, 
          username: result.data.username,
          email: result.data.email 
        },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );

      // Save user info to JSON file
      const userInfo = {
        id: result.data.id,
        username: result.data.username,
        email: result.data.email,
        token: token,
        profile: profileData
      };

      AuthController.saveUserToJson(userInfo);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: {
            id: result.data.id,
            username: result.data.username,
            email: result.data.email
          },
          token: token
        }
      });

    } catch (error) {
      console.error('Register error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error during registration',
        error: error.message
      });
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Please provide email and password'
        });
      }

      // Find user by email
      const result = await DatabaseService.findUserByEmail(email);
      
      if (!result.success || !result.data) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      const user = result.data;

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username,
          email: user.email 
        },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );

      // Get user profile
      const profileResult = await DatabaseService.findUserProfile(user.id);
      const profile = profileResult.success ? profileResult.data : null;

      // Save user info to JSON file
      const userInfo = {
        id: user.id,
        username: user.username,
        email: user.email,
        token: token,
        profile: profile
      };

      AuthController.saveUserToJson(userInfo);

      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          },
          profile: profile,
          token: token
        }
      });

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error during login',
        error: error.message
      });
    }
  }

  // Get current user profile
  static async getProfile(req, res) {
    try {
      const userId = req.user.id;

      const result = await DatabaseService.findUserById(userId);
      
      if (!result.success || !result.data) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const profileResult = await DatabaseService.findUserProfile(userId);
      const profile = profileResult.success ? profileResult.data : null;

      res.json({
        success: true,
        data: {
          user: {
            id: result.data.id,
            username: result.data.username,
            email: result.data.email
          },
          profile: profile
        }
      });

    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error getting profile',
        error: error.message
      });
    }
  }

  // Update user profile
  static async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { bio, dietaryPreference } = req.body;
      const avatarUrl = req.file ? `/uploads/avatars/${req.file.filename}` : null;

      const updateData = {};
      if (bio !== undefined) updateData.bio = bio;
      if (dietaryPreference !== undefined) updateData.dietaryPreference = dietaryPreference;
      if (avatarUrl) updateData.avatarUrl = avatarUrl;

      const result = await DatabaseService.updateUserProfile(userId, updateData);
      
      if (!result.success) {
        return res.status(500).json({
          success: false,
          message: 'Error updating profile',
          error: result.error
        });
      }

      // Update user info in JSON
      const userResult = await DatabaseService.findUserById(userId);
      if (userResult.success) {
        const userInfo = {
          id: userResult.data.id,
          username: userResult.data.username,
          email: userResult.data.email,
          token: req.header('Authorization')?.replace('Bearer ', ''),
          profile: result.data
        };
        AuthController.saveUserToJson(userInfo);
      }

      res.json({
        success: true,
        message: 'Profile updated successfully',
        data: result.data
      });

    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error updating profile',
        error: error.message
      });
    }
  }

  // Save user info to JSON file
  static saveUserToJson(userInfo) {
    try {
      const filePath = path.join(__dirname, '../data/users.json');
      const dir = path.dirname(filePath);
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Read existing users or create new array
      let users = [];
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        users = JSON.parse(fileContent);
      }

      // Update or add user
      const existingUserIndex = users.findIndex(u => u.id === userInfo.id);
      if (existingUserIndex !== -1) {
        users[existingUserIndex] = userInfo;
      } else {
        users.push(userInfo);
      }

      // Write back to file
      fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
    } catch (error) {
      console.error('Error saving user to JSON:', error);
    }
  }

  // Get user from JSON file
  static getUserFromJson(userId) {
    try {
      const filePath = path.join(__dirname, '../data/users.json');
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const users = JSON.parse(fileContent);
        return users.find(u => u.id === userId);
      }
    } catch (error) {
      console.error('Error reading user from JSON:', error);
    }
    return null;
  }
}

module.exports = AuthController; 