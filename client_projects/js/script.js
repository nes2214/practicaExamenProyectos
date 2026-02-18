// Carregar opcions de menú
document.addEventListener('DOMContentLoaded', () => {
  const about = document.getElementById('about-section');
  const projects = document.getElementById('projects-section');
  const newProject = document.getElementById('newProject-section');

  // Apartats Prova
  // a) Ensenyar/amagar les diferents parts de l’aplicació segons es descriu a l’examen (les diferents opcions del menú)
const API = 'http://localhost:3000/api';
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

// Crides asincrones a la API.
// b) Mostrar tots els projectes  (2,5 punts)
async function loadProjects(){
  try{
    const res = await fetch(`${API}/projects`)
    if (!res.ok) throw new Error('Error carregant projectes')
    const data = await res.json()
    renderProjects(data)

  }catch (err) {
      document.getElementById('project-list').innerHTML =
        `<p class="text-red-500">${err.message}</p>`;
    }
}

function renderProjects(data){
  const list = document.getElementById('project-list')
  list.innerHTML = ''

  if(!data.length){
    list.innerHTML ='<p class="text-gray-500">No hi ha projectes disponibles.</p>'
    return;
  }

  data.forEach(p => {
    const li = document.createElement('li');
    li.className = 'bg-white rounded-2xl shadow p-5 flex flex-col gap-2';
    li.innerHTML = `
    <div class="flex justify-between items-center">
          <h2 class="text-lg font-bold text-blue-700">${p.name}</h2>
          <span class="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">${p.category}</span>
        </div>
        <p class="text-gray-600 text-sm">${p.description}</p>
        <div class="flex justify-between items-center mt-2">
          <span class="text-xs text-gray-400">Any: ${p.year}</span>
          <button data-id="${p.id}" class="delete-btn text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full hover:bg-red-200">
            Eliminar
          </button>
        </div>
    `
    list.appendChild(li);
  })
  document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.onclick = () => deleteProject(btn.dataset.id);
    });
}
// c) Creació correcta d’un projecte (formulari, validació, enviament JSON) (2 punts)
document.getElementById('projectForm').onsubmit = async e => {
  e.preventDefault();
  const name        = document.getElementById('name').value.trim();
    const description = document.getElementById('description').value.trim();
    const category    = document.getElementById('category').value;
    const year        = parseInt(document.getElementById('year').value);
  ['name','description','category','year'].forEach(f => {
    document.getElementById(f + 'Error').textContent = '';
  })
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

    try{
      const res = await fetch(`${API}/project`,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, category, year })
      })
      const data = await res.json()
      if(!res.ok) throw new Error('Error creant projecte')
      
      alert(`Projecte creat correctament: ${data.name}`)
      document.getElementById('projectForm').reset();
    }catch (err) {
      alert(`Error: ${err.message}`);
    }
};
// d) Filtrar els projectes per categoria (1,5 punt)
document.getElementById('filter-category').onchange = async function (){
  const category = this.value;
  if(!category){
    loadProjects()
    return;
  }
  try{
    const res = await fetch(`${API}/projects/category/${category}`)
    if (!res.ok) throw new Error('Error carregant projectes de la categoria seleccionada')
    const data = await res.json();
    renderProjects(data)
  } catch (err) {
      document.getElementById('project-list').innerHTML =
        `<p class="text-red-500">${err.message}</p>`;
    }
}
// e) Eliminar un projecte (1,5 punt)

async function deleteProject(id) {
    if (!confirm(`Segur que vols eliminar el projecte #${id}?`)) return;
    try {
      const res = await fetch(`${API}/project/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      loadProjects(); // recarreguem la llista
    } catch (err) {
      alert(`Error eliminant: ${err.message}`);
    }
  }
});