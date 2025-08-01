import api from './api1';

class AuthService {
  // Register new user
  static async register(userData) {
    try {
      const response = await api.post('/register', userData);
      if (response.data.token) {
        // Save token to localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  }

  // Login user
  static async login(credentials) {
    try {
      const response = await api.post('/login', credentials);
      if (response.data.token) {
        // Save token and user info to localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' };
    }
  }

  // Logout user
  static async logout() {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('profile');
    }
  }

  // Get current user
  static getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Get current profile
  static getCurrentProfile() {
    const profile = localStorage.getItem('profile');
    return profile ? JSON.parse(profile) : null;
  }

  // Get token
  static getToken() {
    return localStorage.getItem('token');
  }

  // Check if user is authenticated
  static isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  // Get user profile from server
  static async getProfile() {
    try {
      const response = await api.get('/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to get profile' };
    }
  }

  // Update user profile
  static async updateProfile(profileData) {
    try {
      const formData = new FormData();
      
      // Add text fields
      if (profileData.bio !== undefined) {
        formData.append('bio', profileData.bio);
      }
      if (profileData.dietaryPreference !== undefined) {
        formData.append('dietaryPreference', profileData.dietaryPreference);
      }
      
      // Add avatar file if provided
      if (profileData.avatar) {
        formData.append('avatar', profileData.avatar);
      }

      const response = await api.put('/me', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update profile' };
    }
  }

  // Update user account (name, email, password)
  static async updateUser(userData) {
    try {
      const response = await api.put('/me/update', userData);
      
      // Update localStorage if user data changed
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update user' };
    }
  }
}

export default AuthService; 