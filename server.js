const express = require('express');
const app = express();
const port = 3000;

const hinos = require('./hinos.json');

app.use(express.json());

// buscar todos os hinos
app.get('/hinos', (req, res) => {
  res.json(hinos);
});

// buscar por número
app.get('/hinos/:numero', (req, res) => {
  const numero = req.params.numero;

  const hino = hinos[numero];

  if (!hino) {
    return res.status(404).json({
      erro: 'Hino não encontrado'
    });
  }

  res.json(hino);
});

// buscar por título
app.get('/buscar/:titulo', (req, res) => {
  const titulo = req.params.titulo.toLowerCase();

  const resultado = Object.entries(hinos)
    .filter(([key]) => key !== '-1')
    .filter(([key, hino]) =>
      hino.hino.toLowerCase().includes(titulo)
    )
    .map(([key, hino]) => ({
      numero: key,
      ...hino
    }));

  res.json(resultado);
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});