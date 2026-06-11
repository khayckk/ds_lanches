const express = require('express');
const cors = require('cors');
const {listarItens} = require ('./src/controller/catalogoController')

const app = express();
const porta = 8080;

app.use(cors())
app.use(express.json())

app.get('/api/catalogo', listarItens)