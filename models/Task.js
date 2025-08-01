const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Task = sequelize.define('Task', {
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  fileUrl: DataTypes.STRING,
  userId: DataTypes.INTEGER,
});

module.exports = { Task };
