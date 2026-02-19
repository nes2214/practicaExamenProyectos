// Carregar opcions de menú
document.addEventListener('DOMContentLoaded', () => {
  const about = document.getElementById('about-section');
  const projects = document.getElementById('projects-section');
  const newProject = document.getElementById('newProject-section');

  const API = 'http://localhost:3000/api';

  // a) Ensenyar/amagar les diferents parts de l'aplicació
  document.getElementById('about-link').onclick = e => {
    e.preventDefault();
    about.classList.remove('hidden');
    projects.classList.add('hidden');
    newProject.classList.add('hidden');
  };

  document.getElementById('projects-link').onclick = e => {
    e.preventDefault();
    about.classList.add('hidden');
    projects.classList.remove('hidden');
    newProject.classList.add('hidden');
    loadProjects();
  };

  document.getElementById('newproject-link').onclick = e => {
    e.preventDefault();
    about.classList.add('hidden');
    projects.classList.add('hidden');
    newProject.classList.remove('hidden');
  };

  // b) Mostrar tots els projectes
  let projectsCache = []; // cache per accedir als projectes per ID

  async function loadProjects() {
    try {
      const res = await fetch(`${API}/projects`);
      if (!res.ok) throw new Error('Error carregant projectes');
      const data = await res.json();
      projectsCache = data;
      renderProjects(data);
    } catch (err) {
      document.getElementById('project-list').innerHTML =
        `<p class="text-red-500">${err.message}</p>`;
    }
  }

  function renderProjects(data) {
    projectsCache = data;
    const list = document.getElementById('project-list');
    list.innerHTML = '';

    if (!data.length) {
      list.innerHTML = '<p class="text-gray-500">No hi ha projectes disponibles.</p>';
      return;
    }

    data.forEach(p => {
      const li = document.createElement('li');
      li.className = 'bg-white rounded-2xl shadow p-5 flex flex-col gap-2';

      const editBtn = document.createElement('button');
      editBtn.className = 'edit-btn text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full hover:bg-yellow-200';
      editBtn.textContent = 'Editar';
      editBtn.onclick = () => openEditModal(p);

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full hover:bg-red-200';
      deleteBtn.textContent = 'Eliminar';
      deleteBtn.onclick = () => deleteProject(p.id);

      li.innerHTML = `
        <div class="flex justify-between items-center">
          <h2 class="text-lg font-bold text-blue-700">${p.name}</h2>
          <span class="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">${p.category}</span>
        </div>
        <p class="text-gray-600 text-sm">${p.description}</p>
        <div class="flex justify-between items-center mt-2">
          <span class="text-xs text-gray-400">Any: ${p.year}</span>
          <div class="btn-group flex gap-2"></div>
        </div>
      `;

      li.querySelector('.btn-group').appendChild(editBtn);
      li.querySelector('.btn-group').appendChild(deleteBtn);
      list.appendChild(li);
    });
  }

  // c) Creació correcta d'un projecte
  document.getElementById('projectForm').onsubmit = async e => {
    e.preventDefault();
    const name        = document.getElementById('name').value.trim();
    const description = document.getElementById('description').value.trim();
    const category    = document.getElementById('category').value;
    const year        = parseInt(document.getElementById('year').value);

    ['name', 'description', 'category', 'year'].forEach(f => {
      document.getElementById(f + 'Error').textContent = '';
    });

    let valid = true;
    if (!name || name.length > 50) {
      document.getElementById('nameError').textContent = 'Nom obligatori, màxim 50 caràcters';
      valid = false;
    }
    if (!description || description.length > 200) {
      document.getElementById('descriptionError').textContent = 'Descripció obligatòria, màxim 200 caràcters';
      valid = false;
    }
    if (!category) {
      document.getElementById('categoryError').textContent = 'Selecciona una categoria';
      valid = false;
    }
    const currentYear = new Date().getFullYear();
    if (!year || year < currentYear - 30 || year > currentYear) {
      document.getElementById('yearError').textContent = `Any entre ${currentYear - 30} i ${currentYear}`;
      valid = false;
    }
    if (!valid) return;

    try {
      const res = await fetch(`${API}/project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, category, year })
      });
      const data = await res.json();
      if (!res.ok) throw new Error('Error creant projecte');
      alert(`Projecte creat correctament: ${data.name}`);
      document.getElementById('projectForm').reset();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  // d) Filtrar els projectes per categoria
  document.getElementById('filter-category').onchange = async function () {
    const category = this.value;
    if (!category) {
      loadProjects();
      return;
    }
    try {
      const res = await fetch(`${API}/projects/category/${category}`);
      if (!res.ok) throw new Error('Error carregant projectes de la categoria seleccionada');
      const data = await res.json();
      renderProjects(data);
    } catch (err) {
      document.getElementById('project-list').innerHTML =
        `<p class="text-red-500">${err.message}</p>`;
    }
  };

  // e) Eliminar un projecte
  async function deleteProject(id) {
    if (!confirm(`Segur que vols eliminar el projecte #${id}?`)) return;
    try {
      const res = await fetch(`${API}/project/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      loadProjects();
    } catch (err) {
      alert(`Error eliminant: ${err.message}`);
    }
  }

  // f) Editar un projecte (PUT)
  function openEditModal(p) {
    document.getElementById('edit-id').value          = p.id;
    document.getElementById('edit-name').value        = p.name;
    document.getElementById('edit-description').value = p.description;
    document.getElementById('edit-category').value    = p.category;
    document.getElementById('edit-year').value        = p.year;

    ['name', 'description', 'category', 'year'].forEach(f => {
      document.getElementById('edit-' + f + 'Error').textContent = '';
    });

    document.getElementById('edit-modal').classList.remove('hidden');
  }

  document.getElementById('edit-modal-close').onclick = () => {
    document.getElementById('edit-modal').classList.add('hidden');
  };

  // Tancar modal clicant fora
  document.getElementById('edit-modal').onclick = function (e) {
    if (e.target === this) this.classList.add('hidden');
  };

  document.getElementById('editForm').onsubmit = async e => {
    e.preventDefault();

    const id          = document.getElementById('edit-id').value;
    const name        = document.getElementById('edit-name').value.trim();
    const description = document.getElementById('edit-description').value.trim();
    const category    = document.getElementById('edit-category').value;
    const year        = parseInt(document.getElementById('edit-year').value);

    ['name', 'description', 'category', 'year'].forEach(f => {
      document.getElementById('edit-' + f + 'Error').textContent = '';
    });

    let valid = true;
    if (!name || name.length > 50) {
      document.getElementById('edit-nameError').textContent = 'Nom obligatori, màxim 50 caràcters';
      valid = false;
    }
    if (!description || description.length > 200) {
      document.getElementById('edit-descriptionError').textContent = 'Descripció obligatòria, màxim 200 caràcters';
      valid = false;
    }
    if (!category) {
      document.getElementById('edit-categoryError').textContent = 'Selecciona una categoria';
      valid = false;
    }
    const currentYear = new Date().getFullYear();
    if (!year || year < currentYear - 30 || year > currentYear) {
      document.getElementById('edit-yearError').textContent = `Any entre ${currentYear - 30} i ${currentYear}`;
      valid = false;
    }
    if (!valid) return;

    try {
      const res = await fetch(`${API}/project/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, category, year })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error actualitzant projecte');

      alert(`Projecte actualitzat correctament: ${data.project.name}`);
      document.getElementById('edit-modal').classList.add('hidden');
      loadProjects();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };
});