const { DataTypes } = require('sequelize');
const db = require('../db/conn');

const Task = db.define('Task', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
  },
  priority: {
    type: DataTypes.ENUM('Baixa', 'Média', 'Alta'),
    defaultValue: 'Média',
  },
  done: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  dueDate: {
    type: DataTypes.DATEONLY, // Apenas data, sem hora
    allowNull: true,
  },
});

module.exports = Task;