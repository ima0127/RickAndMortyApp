const input = document.getElementById("search");
const btn = document.querySelector(".fa-magnifying-glass");

const img = document.getElementById("img");
const chaName = document.getElementById("name");
const chaStatus = document.getElementById("status");
const chaSpecies = document.getElementById("species"); 
const chaGender = document.getElementById("gender");
const chaOrigin = document.getElementById("origin");
const chaLocation = document.getElementById("location");
const chaEpisode = document.getElementById("episode");

async function getData(id) {
    try {
        const request = await fetch(`https://rickandmortyapi.com/api/character/?name=${id}`);
        if (!request.ok) {
            throw new Error(`Error, the request was failure, code: ` + request.status);
        }

        const requestData = await request.json();
        const character = requestData.results[0]; // ✅ aquí defines "character"

        img.src = character.image;
        chaName.textContent = character.name;
        chaStatus.innerHTML = `<strong>Status:</strong> ${character.status}`;
        chaSpecies.innerHTML = `<strong>Species:</strong> ${character.species}`;
        chaGender.innerHTML = `<strong>Gender:</strong> ${character.gender}`;
        chaOrigin.innerHTML = `<strong>Origin:</strong> ${character.origin.name}`;
        chaLocation.innerHTML = `<strong>Current Location:</strong> ${character.location.name}`;

        const episodios = await Promise.all(
            character.episode.map(url => fetch(url).then(res => res.json()))
        );

        const codigos = episodios.map(ep => ep.episode);
        chaEpisode.innerHTML = `<strong>Episodes:</strong> ${codigos.join(', ')}`;

    } catch (error) {
        console.error("Error to doing a peticion: ", error);
        chaName.textContent = "Character not found";
        img.src = "";
        chaStatus.innerHTML = "";
        chaSpecies.innerHTML = "";
        chaGender.innerHTML = "";
        chaOrigin.innerHTML = "";
        chaLocation.innerHTML = "";
        chaEpisode.innerHTML = "";
    }
}

btn.addEventListener("click", function () {
    getData(input.value);
});
