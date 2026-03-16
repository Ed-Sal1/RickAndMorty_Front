import { useState } from 'react'
import './App.css'

function App() {
  const [personaje, setPersonaje] = useState([])


 const showPersonaje = async () => {
  try {
    const res = await fetch("http://localhost:8080/api/v1/characters");
    if (!res.ok) {
      throw new Error("Error al cargar el personaje");
    }
    const listPersonaje = await res.json();

    setPersonaje(listPersonaje);
  } catch (error) {
    console.error("Error:", error);
  }
}

  return (
    <>
      <h1>Rick and Morty API</h1>
      <button onClick={showPersonaje}>Mostrar Personajes</button>
      <section className="character-list">
        {personaje.length > 0 ? (
          personaje.map((personaje) => (
            <article className="character-card" key={personaje.id}>
              <img
                src={personaje.image || 'https://via.placeholder.com/400x300?text=Rick+and+Morty'}
                alt={personaje.name}
              />
              <article className="info">
                <h3>{personaje.name || "Sin nombre"}</h3>
                <p><strong>Especie:</strong> {personaje.specie || "No definida"}</p>
                <p><strong>Tipo:</strong> {personaje.type || "No definido"}</p>
                <p><strong>Género:</strong> {personaje.gender || "No definido"}</p>
                <p><strong>Origen:</strong> {personaje.origin || "Desconocido"}</p>
              </article>
            </article>
          ))
        ) : (
          <section className="empty-state">
            <h3>No se encontró el personaje</h3>
            <p>Aún no hay registros disponibles en la base de datos.</p>
          </section>
        )}
      </section>            
         </>
  )



  
}
export default App
