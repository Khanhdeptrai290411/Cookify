const User = require('./User');
const UserProfile = require('./UserProfile');
const Recipe = require('./Recipe');
const Favorite = require('./Favorite');
const Rating = require('./Rating');
const BlogPost = require('./BlogPost');
const Comment = require('./Comment');
const Like = require('./Like');
const SavedPost = require('./SavedPost');

// User associations
User.hasOne(UserProfile, { foreignKey: 'userId', as: 'profile' });
UserProfile.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' });
Favorite.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(BlogPost, { foreignKey: 'userId', as: 'blogPosts' });
BlogPost.belongsTo(User, { foreignKey: 'userId', as: 'author' });

User.hasMany(Comment, { foreignKey: 'userId', as: 'comments' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Like, { foreignKey: 'userId', as: 'likes' });
Like.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(SavedPost, { foreignKey: 'userId', as: 'savedPosts' });
SavedPost.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Recipe associations
Recipe.hasMany(Favorite, { foreignKey: 'recipeId', as: 'favorites' });
Favorite.belongsTo(Recipe, { foreignKey: 'recipeId', as: 'recipe' });

Recipe.hasMany(Rating, { foreignKey: 'recipeId', as: 'ratings' });
Rating.belongsTo(Recipe, { foreignKey: 'recipeId', as: 'recipe' });

// BlogPost associations
BlogPost.hasMany(Comment, { foreignKey: 'blogPostId', as: 'comments' });
Comment.belongsTo(BlogPost, { foreignKey: 'blogPostId', as: 'blogPost' });

BlogPost.hasMany(Like, { foreignKey: 'blogPostId', as: 'likes' });
Like.belongsTo(BlogPost, { foreignKey: 'blogPostId', as: 'blogPost' });

BlogPost.hasMany(SavedPost, { foreignKey: 'blogPostId', as: 'savedPosts' });
SavedPost.belongsTo(BlogPost, { foreignKey: 'blogPostId', as: 'blogPost' });

module.exports = {
  User,
  UserProfile,
  Recipe,
  Favorite,
  Rating,
  BlogPost,
  Comment,
  Like,
  SavedPost
}; 