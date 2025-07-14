const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const Comment = sequelize.define('Comment', {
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
  },
  content: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'comments',
  schema: 'cookify',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Comment; 