const apiShowCharacter = "http://localhost:8080/api/v1/characters";
const grid = document.getElementById("charactersContainer");

let listCharacters = [];

async function showCharacters() {
    try {
        const res = await fetch(apiShowCharacter);

        if (!res.ok) {
            throw new Error("Error al cargar los personajes");
        }

        listCharacters = await res.json();
        renderCharacters(listCharacters);

    } catch (error) {
        console.error("Error:", error);
        grid.innerHTML = `
            <div class="empty-state">
                <h3>Error al cargar los personajes</h3>
                <p>No fue posible recuperar la información desde el backend.</p>
            </div>
        `;
    }
}

function renderCharacters(characters) {
    grid.innerHTML = "";

    if (!characters || characters.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>No se encontraron personajes</h3>
                <p>Aún no hay registros disponibles en la base de datos.</p>
            </div>
        `;
        return;
    }

    characters.forEach(character => {
        const card = document.createElement("div");
        card.className = "character-card";

        card.innerHTML = `
            <img 
                src="${character.image || 'https://via.placeholder.com/400x300?text=Rick+and+Morty'}" 
                alt="${character.name}"
            >
            <div class="info">
                <h3>${character.name || "Sin nombre"}</h3>
                <p><strong>Especie:</strong> ${character.specie || "No definida"}</p>
                <p><strong>Tipo:</strong> ${character.type || "No definido"}</p>
                <p><strong>Género:</strong> ${character.gender || "No definido"}</p>
                <p><strong>Origen:</strong> ${character.origin || "Desconocido"}</p>
            </div>
        `;

        grid.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    showCharacters();
});