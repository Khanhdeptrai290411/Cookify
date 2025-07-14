const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const Recipe = sequelize.define('Recipe', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  cookTime: {
    type: DataTypes.INTEGER,
    field: 'cook_time'
  },
  servings: {
    type: DataTypes.INTEGER
  },
  dietType: {
    type: DataTypes.TEXT,
    field: 'diet_type'
  }
}, {
  tableName: 'recipes',
  schema: 'cookify',
  timestamps: false
});

module.exports = Recipe; 