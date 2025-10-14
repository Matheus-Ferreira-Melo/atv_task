const Task = require('../models/task'); // O Controller precisa do Model para interagir com o banco

module.exports = {
  // Função para RENDERIZAR a página com todas as tarefas
async showTasks(req, res) {
  
  // Captura o parâmetro de query (?status=done ou ?status=pending)
  const status = req.query.status;
  const whereClause = {};

  if (status === 'done') whereClause.done = true;
  if (status === 'pending') whereClause.done = false;

  // Busca tarefas filtradas ou todas, caso não haja filtro
  let tasks = await Task.findAll({ where: whereClause, raw: true });

  // Adiciona uma classe CSS conforme a prioridade (Alta, Média, Baixa)
  tasks = tasks.map(task => {
    let cssClass = '';
    if (task.priority === 'Alta') cssClass = 'priority-alta';
    else if (task.priority === 'Média') cssClass = 'priority-media';
    else cssClass = 'priority-baixa';
    return { ...task, priorityClass: cssClass };
  });

  // Renderiza a view com as tarefas e o filtro atual
  res.render('all', { tasks, filter: status });
},

  // Função para RENDERIZAR a página de criação de tarefa
  createTask(req, res) {
    res.render('create');
  },

  // Função para SALVAR uma nova tarefa no banco
  async saveTask(req, res) {
    // Pega os dados enviados pelo formulário no corpo (body) da requisição
    await Task.create({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      done: false, // O status inicial é sempre 'false'
      dueDate: req.body.dueDate || null,
    });
    // Redireciona o usuário para a página inicial após a criação
    res.redirect('/tasks');
  },

  // Função para RENDERIZAR a página de edição com dados de UMA tarefa
  async editTask(req, res) {
    // Pega o 'id' que vem na URL (ex: /tasks/edit/5)
    const id = req.params.id;
    // Pede ao Model para buscar a tarefa específica pela sua Chave Primária (id)
    const task = await Task.findByPk(id, { raw: true });
    // Renderiza a view 'edit.handlebars' e envia os dados da tarefa encontrada
    res.render('edit', { task });
  },

  // Função para ATUALIZAR uma tarefa no banco
  async updateTask(req, res) {
    // Pega o 'id' que vem do campo escondido (<input type="hidden">) do formulário
    const id = req.body.id;
    await Task.update(
      {
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        // Lógica para checkbox: se ele for marcado, req.body.done será 'on', senão será 'undefined'.
        done: req.body.done === 'on' ? true : false,
        dueDate: req.body.dueDate || null,

      },
      { where: { id: id } } // Cláusula WHERE: atualize APENAS a tarefa com este id
    );
    res.redirect('/tasks');
  },

  // Função para DELETAR uma tarefa
  async deleteTask(req, res) {
    const id = req.body.id;
    await Task.destroy({ where: { id: id } }); // DELETE FROM Tasks WHERE id = ?
    res.redirect('/tasks');
  },
};