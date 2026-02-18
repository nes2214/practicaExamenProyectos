// index.js
'use strict'
const express = require('express') 
const bodyParser=require('body-parser')
const mysql = require('mysql2');
const app=express() 
app.use(bodyParser.urlencoded({extended:false})) 
app.use(bodyParser.json())

// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Connexió MySQL
function crearConnexio() {
  return mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'examen_uf2'
  });
}

// POST: obtenir animals per espècie
app.post('/animals/by-species', (req, res) => {
  const esp = req.body.especie;
  const conn = crearConnexio();
  conn.connect();
  conn.query('SELECT * FROM animals WHERE especie = ?', [esp], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
  conn.end();
});

// DELETE: eliminar animal
app.delete('/animals/:id', (req, res) => {
  const id = req.params.id;
  const conn = crearConnexio();
  conn.connect();
  conn.query('DELETE FROM animals WHERE id = ?', [id], (err) => {
    if (err) throw err;
    res.json({ missatge: 'Animal eliminat!' });
  });
  conn.end();
});

app.listen(3000, ()=>{ console.log('Aquesta és la nostra API-REST que corre en http://localhost:3000') })