let currentId = 1;

const carta = (character) => 
  ` <div class="boxCha">
      <img src="${character.image}" alt="${character.name}" id="img">
      <h2 id="name">${character.name}</h2>
      <p id="status"><strong>Status:</strong> ${character.status}</p>
      <p id="species"><strong>Species:</strong> ${character.species}</p>
      <p id="gender"><strong>Gender:</strong> ${character.gender}</p>
    </div>`;

function loadCha() {
  const ids = [];
  for (let i = currentId; i < currentId + 10; i++) {
    ids.push(i);
  }

  fetch(`https://rickandmortyapi.com/api/character/[${ids.join(',')}]`)
    .then(response => response.json())
    .then(data => {
      const personajes = data;
      const contenedor = document.querySelector('.all-characters');
      contenedor.innerHTML = '';

      personajes.forEach(character => {
        contenedor.innerHTML += carta(character);
      });

      currentId += 10; 
    })
    .catch(error => {
      console.error("Error al obtener los personajes:", error);
    });
}


loadCha();

document.getElementById('btn-next').addEventListener('click', loadCha);
