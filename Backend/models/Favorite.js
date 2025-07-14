const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const Favorite = sequelize.define('Favorite', {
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
  }
}, {
  tableName: 'favorites',
  schema: 'cookify',
  timestamps: true,
  createdAt: 'added_at',
  updatedAt: false
});

module.exports = Favorite; 