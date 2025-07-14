const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const SavedPost = sequelize.define('SavedPost', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  blogPostId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'blog_post_id',
    references: {
      model: 'blog_posts',
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'saved_posts',
  schema: 'cookify',
  timestamps: true,
  createdAt: 'saved_at',
  updatedAt: false
});

module.exports = SavedPost; 