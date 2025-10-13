// 1. IMPORTAÇÕES
const express = require('express');
const exphbs = require('express-handlebars');
const conn = require('./db/conn');
const Task = require('./models/task');
const taskRoutes = require('./routes/taskRoutes');

// 2. INICIALIZAÇÃO DO EXPRESS
const app = express();
const PORT = 3000;

// 3. CONFIGURAÇÃO DE MIDDLEWARES
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Registra um helper simples para comparar valores em templates
app.engine(
  'handlebars',
  exphbs({
    helpers: {
      ifEquals: function (a, b, options) {
        return a === b ? options.fn(this) : options.inverse(this);
      },
    },
  })
);
app.set('view engine', 'handlebars');
app.use(express.static('public'));

// 4. USO DAS ROTAS
app.use('/tasks', taskRoutes);
app.get('/', (req, res) => res.redirect('/tasks'));

// 5. CONEXÃO COM O BANCO E INICIALIZAÇÃO DO SERVIDOR
conn
  .sync()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Servidor rodando com sucesso em http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.log('❌ Erro ao conectar com o banco de dados:', err));