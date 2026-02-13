const { Sequelize } = require('sequelize');
const path = require('path');

// Criamos uma instância do Sequelize configurada para SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'), // Onde o arquivo será salvo
  logging: false // Deixa o console mais limpo, sem mostrar os comandos SQL
});

module.exports = sequelize;