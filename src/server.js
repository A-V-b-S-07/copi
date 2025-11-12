const express = require("express");
const cors = require("cors");
const connection = require("./db_config");
const app = express();

app.use(cors());
app.use(express.json());

const port = 3030;

/* ======== ROTAS EXISTENTES ======== */

// Cadastro
app.post('/cadastro', (req, res) => {
  console.log(req.body);
  const { username, password, email, cpf, numero } = req.body;
  const query = "INSERT INTO users (username, password, email, cpf, numero) VALUES (?,?,?,?,?)";
  
  connection.query(query, [username, password, email, cpf, numero], (err, results) => {
      if (err) {
          return res.status(500).json({success:false, message:'Erro no servidor'});
      } else {
          res.json({
              success:true,
              message:'Cadastro bem sucedido',
              data:{ id: results.insertId, username, password, email, cpf, numero }
          });
      }
  });
});

// Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  
  connection.query(query, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Erro no servidor.' });
    }

    if (results.length > 0) {
      res.json({ success: true, message: 'Login bem-sucedido!' });
    } else {
      res.json({ success: false, message: 'Usuário ou senha incorretos!' });
    }
  });
});


/* ======== ROTAS NOVAS - AGENDA ======== */

// GET - Listar compromissos
app.get('/compromissos', (req, res) => {
  const query = "SELECT * FROM compromissos ORDER BY data ASC";
  connection.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ success:false, message:'Erro ao buscar compromissos' });
    }
    res.json(results);
  });
});

// POST - Adicionar compromisso
app.post('/compromissos', (req, res) => {
  const { data, descricao } = req.body;
  const query = "INSERT INTO compromissos (data, descricao) VALUES (?, ?)";
  
  connection.query(query, [data, descricao], (err, results) => {
    if (err) {
      return res.status(500).json({ success:false, message:'Erro ao adicionar compromisso' });
    }
    res.json({ success:true, message:'Compromisso adicionado com sucesso', id: results.insertId });
  });
});

// DELETE - Excluir compromisso
app.delete('/compromissos/:id', (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM compromissos WHERE id = ?";
  
  connection.query(query, [id], (err) => {
    if (err) {
      return res.status(500).json({ success:false, message:'Erro ao excluir compromisso' });
    }
    res.json({ success:true, message:'Compromisso excluído com sucesso' });
  });
});


/* ======== INICIAR SERVIDOR ======== */
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
