// api.js
'use strict'
const express = require('express');
const bodyParser=require('body-parser');
const app=express();
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

// Base de dades (fake) de projectes.
const { projects, currentId } = require('./projects');

// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
const PORT = 3000;

// Manejar JSON mal format
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON format' });
  }
  next();
});

// =======================
// Variables globals
// =======================
let projectList = [...projects];
let idCounter = currentId;

// =======================
// Validació
// =======================
function validateProjectFields(project) {
  const { name, description, category, year, lang } = project;
  const currentYear = new Date().getFullYear();
  const validCategories = ['eines','llibreria','recursos'];

  if (!name || typeof name !== 'string' || name.length > 50) {
    return 'Invalid name: required, max 50 characters';
  }

  if (!description || typeof description !== 'string' || description.length > 200) {
    return 'Invalid description: required, max 200 characters';
  }

  if (!category || !validCategories.includes(category)) {
    return `Invalid category: must be one of ${validCategories.join(', ')}`;
  }

  if (!year || typeof year !== 'number' || year < currentYear - 30 || year > currentYear) {
    return 'Invalid year: must be a valid recent year';
  }

  return null;
}

// =======================
// Rutes
// =======================

// Obtenir tots els projectes
app.get('/api/projects', (req, res) => {
  res.json(projectList);
});

// Obtenir un projecte concret per ID
app.get('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const project = projectList.find(p => p.id === parseInt(id));
  if (!project) {
    return res.status(404).json({ message: `Project with ID ${id} not found` });
  }
  res.json(project);
});

// Cercar per categoria
app.get('/api/projects/category/:category', (req, res) => {
  const { category } = req.params;
  const filtered = projectList.filter(p => p.category === category);
  if (!filtered.length) return res.status(404).json({ message: `No projects found for category: ${category}` });
  res.json(filtered);
});

// Afegir projecte
app.post('/api/project', (req, res) => {
  const validationError = validateProjectFields(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const newProject = { id: idCounter++, ...req.body };
  projectList.push(newProject);
  res.status(201).json({ message: 'Project added successfully', project: newProject });
});

// Modificar projecte
app.put('/api/project/:id', (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: 'ID is required' });

  const project = projectList.find(p => p.id === parseInt(id));
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const validationError = validateProjectFields(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  Object.assign(project, req.body);
  res.json({ message: 'Project updated successfully', project });
});

// Eliminar projecte
app.delete('/api/project/:id', (req, res) => {
  const index = projectList.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Project not found' });

  const deleted = projectList.splice(index, 1);
  res.json({ message: 'Project deleted successfully', project: deleted[0] });
});

// =======================
// Servidor
// =======================
app.listen(PORT, () => {
  console.log(`🧬 Bioinformatics API running on http://localhost:${PORT}/api/projects`);
});