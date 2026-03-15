const api = "http://localhost:8080/api/v1/characters/makeCharacter";
const form = document.getElementById("characterForm");

form.addEventListener("submit", async (e) => {
    //e.preventDefault();
debugger
    const formData = new FormData();
    formData.append("name", document.getElementById("name").value);
    formData.append("specie", document.getElementById("specie").value);
    formData.append("gender", document.getElementById("gender").value);
    formData.append("origin", document.getElementById("origin").value);
    formData.append("type", document.getElementById("type").value);
    formData.append("image", document.getElementById("image").files[0]);

    const response = await fetch(api, {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error("No se pudo crear el personaje");
    }

    const data = await response.json();
    console.log(data);


    if (!characterData.name || !characterData.specie) {
        alert("El nombre y la especie son obligatorios");
        return;
    }

    try {
        const res = await fetch(apiMakeCharacter, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(characterData)
        });

        if (!res.ok) {
            throw new Error("Error al crear el personaje");
        }

        const newCharacter = await res.json();
        alert(`Personaje creado: ${newCharacter.name}`);

        form.reset();

        if (typeof showCharacters === "function") {
            showCharacters();
        }

    } catch (error) {
        console.error("Error al crear personaje:", error);
        alert("No se pudo crear el personaje");
    }
});