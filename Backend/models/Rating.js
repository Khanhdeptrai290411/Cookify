const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const Rating = sequelize.define('Rating', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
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
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'recipe_id',
    references: {
      model: 'recipes',
      key: 'id'
    }
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
      max: 5
    }
  },
  comment: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'ratings',
  schema: 'cookify',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Rating; 