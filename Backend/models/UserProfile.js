const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/connection');

const UserProfile = sequelize.define('UserProfile', {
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
  avatarUrl: {
    type: DataTypes.TEXT,
    field: 'avatar_url'
  },
  bio: {
    type: DataTypes.TEXT
  },
  dietaryPreference: {
    type: DataTypes.TEXT,
    field: 'dietary_preference'
  }
}, {
  tableName: 'user_profiles',
  schema: 'cookify',
  timestamps: false
});

module.exports = UserProfile; 