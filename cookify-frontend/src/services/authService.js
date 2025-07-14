import api from './api1';

class AuthService {
  // Register new user
  static async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data.success) {
        // Save token to localStorage
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Registration failed' };
    }
  }

  // Login user
  static async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      if (response.data.success) {
        // Save token and user info to localStorage
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        if (response.data.data.profile) {
          localStorage.setItem('profile', JSON.stringify(response.data.data.profile));
        }
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Login failed' };
    }
  }

  // Logout user
  static logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('profile');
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
      const response = await api.get('/auth/profile');
      if (response.data.success) {
        localStorage.setItem('profile', JSON.stringify(response.data.data.profile));
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to get profile' };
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

      const response = await api.put('/auth/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        localStorage.setItem('profile', JSON.stringify(response.data.data));
        return response.data;
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to update profile' };
    }
  }
}

export default AuthService; 