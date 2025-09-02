import cors from 'cors'
import express from 'express'
import pkg from './generated/prisma/index.js';
const { PrismaClient } = pkg;

const prisma = new PrismaClient()
const app = express()
app.use(express.json());
app.use(cors())


app.post('/usuarios', async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: {
        email: req.body.email,
        name: req.body.name,
        age: req.body.age
      }
    });

    res.status(200).json(user); 
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/usuarios/:id', async (req, res) => {
  try {
    const user = await prisma.user.update({
        where:{
           id: req.params.id
        },
        data: {
        email: req.body.email,
        name: req.body.name,
        age: req.body.age
      }
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/usuarios/:id', async (req, res) => {
    try {
    const user = await prisma.user.delete({
        where:{
           id: req.params.id
        }});

    res.status(201).json({message: "Usuario Deletado Com Sucesso"}); 
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})


app.get('/usuarios', async (req, res) => {
  try {
    const { name } = req.query; // pega o valor passado depois de ?name=

    let users;
    if (name) {
      users = await prisma.user.findMany({
        where: { name: name }
      });
    } else {
      users = await prisma.user.findMany(); // se não passar name, retorna todos
    }

    if (users.length === 0) {
      return res.status(404).json({ error: "Nenhum usuário encontrado" });
    }

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



app.listen(3000)


/*
    1) Tipo de Rota / Método HTTP
    2) Endereço

    Criar nossa API

    -Criar um Usuário
    -Listar todos os usuários
    -editar um usuário
    -delete usuário

    dbuser
    FZjRjvACwxpoJG2y
*/ 