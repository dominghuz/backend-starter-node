const express = require('express');
const db = require('./src/config/db'); // Importamos a configuração do banco de dados
const User = require('./src/models/User'); // Importamos o model para o sync

const app = express();
app.use(express.json()); // Permite que o Express entenda JSON no corpo das requisições

// Rota de teste
app.get('/', (req, res) => {
  res.send('API Backend Starter rodando com sucesso! 🚀');
});

// Sincronizar banco de dados e ligar o servidor
const PORT = 3000;

// O { force: false } garante que ele não apague os dados toda vez que reiniciar
db.sync({ force: false })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
      console.log('Banco de dados SQLite conectado.');
    });
  })
  .catch(err => {
    console.error('Erro ao conectar ao banco de dados:', err);
  });