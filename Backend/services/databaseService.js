const { sequelize } = require('../database/connection');
const { User, UserProfile, Recipe, Favorite, Rating, BlogPost, Comment, Like, SavedPost } = require('../models');

class DatabaseService {
  // User operations
  static async createUser(userData) {
    try {
      const user = await User.create(userData);
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async findUserByEmail(email) {
    try {
      const user = await User.findOne({ 
        where: { email },
        include: [{ model: UserProfile, as: 'profile' }]
      });
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async findUserById(id) {
    try {
      const user = await User.findByPk(id, {
        include: [{ model: UserProfile, as: 'profile' }]
      });
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async createUserProfile(profileData) {
    try {
      const profile = await UserProfile.create(profileData);
      return { success: true, data: profile };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async findUserProfile(userId) {
    try {
      const profile = await UserProfile.findOne({
        where: { userId }
      });
      return { success: true, data: profile };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async updateUserProfile(userId, updateData) {
    try {
      const profile = await UserProfile.findOne({
        where: { userId }
      });

      if (!profile) {
        // Create profile if it doesn't exist
        const newProfile = await UserProfile.create({
          userId,
          ...updateData
        });
        return { success: true, data: newProfile };
      }

      // Update existing profile
      await profile.update(updateData);
      return { success: true, data: profile };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Recipe operations
  static async createRecipe(recipeData) {
    try {
      const recipe = await Recipe.create(recipeData);
      return { success: true, data: recipe };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async findRecipeById(id) {
    try {
      const recipe = await Recipe.findByPk(id, {
        include: [
          { model: Rating, as: 'ratings', include: [{ model: User, as: 'user' }] },
          { model: Favorite, as: 'favorites' }
        ]
      });
      return { success: true, data: recipe };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getAllRecipes() {
    try {
      const recipes = await Recipe.findAll({
        include: [
          { model: Rating, as: 'ratings' },
          { model: Favorite, as: 'favorites' }
        ]
      });
      return { success: true, data: recipes };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Favorite operations
  static async addToFavorites(userId, recipeId) {
    try {
      const existing = await Favorite.findOne({
        where: { userId, recipeId }
      });
      
      if (existing) {
        return { success: false, error: 'Recipe already in favorites' };
      }

      const favorite = await Favorite.create({ userId, recipeId });
      return { success: true, data: favorite };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async removeFromFavorites(userId, recipeId) {
    try {
      const deleted = await Favorite.destroy({
        where: { userId, recipeId }
      });
      
      if (deleted === 0) {
        return { success: false, error: 'Favorite not found' };
      }
      
      return { success: true, message: 'Removed from favorites' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getUserFavorites(userId) {
    try {
      const favorites = await Favorite.findAll({
        where: { userId },
        include: [{ model: Recipe, as: 'recipe' }]
      });
      return { success: true, data: favorites };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Rating operations
  static async addRating(userId, recipeId, score, comment = null) {
    try {
      const existing = await Rating.findOne({
        where: { userId, recipeId }
      });
      
      if (existing) {
        // Update existing rating
        await existing.update({ score, comment });
        return { success: true, data: existing, message: 'Rating updated' };
      } else {
        // Create new rating
        const rating = await Rating.create({ userId, recipeId, score, comment });
        return { success: true, data: rating, message: 'Rating added' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Blog operations
  static async createBlogPost(userId, postData) {
    try {
      const blogPost = await BlogPost.create({
        userId,
        ...postData
      });
      return { success: true, data: blogPost };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getAllBlogPosts() {
    try {
      const posts = await BlogPost.findAll({
        include: [
          { model: User, as: 'author' },
          { model: Comment, as: 'comments' },
          { model: Like, as: 'likes' }
        ],
        order: [['createdAt', 'DESC']]
      });
      return { success: true, data: posts };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Database health check
  static async healthCheck() {
    try {
      await sequelize.authenticate();
      return { success: true, message: 'Database connection is healthy' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = DatabaseService; 