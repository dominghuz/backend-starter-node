const { DataTypes } = require('sequelize');
const db = require('../config/db');

const User = db.define('User', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: { isEmail: true }
  }
});

module.exports = User;