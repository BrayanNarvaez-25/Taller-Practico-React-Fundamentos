import { useState } from 'react'

function Pelicula({ titulo, esFavorita, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        cursor: 'pointer',
        padding: '12px 20px',
        borderRadius: '10px',
        border: esFavorita ? '2px solid #f5c518' : '1px solid #444',
        background: esFavorita ? '#2a2200' : '#1e1e1e',
        color: esFavorita ? '#f5c518' : '#e0e0e0',
        fontSize: '15px',
        fontWeight: esFavorita ? '600' : '400',
        transition: 'all 0.2s',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}
    >
      {esFavorita && <span>⭐</span>}
      {titulo}
    </div>
  )
}

function App() {
  const [peliculas, setPeliculas] = useState([
    { id: 1, titulo: 'El Padrino', esFavorita: false },
    { id: 2, titulo: 'El Señor de los Anillos', esFavorita: false },
    { id: 3, titulo: 'Pulp Fiction', esFavorita: false },
    { id: 4, titulo: 'Forrest Gump', esFavorita: false },
    { id: 5, titulo: 'Inception', esFavorita: false },
    { id: 6, titulo: 'Interstellar', esFavorita: false },
  ])
  const [nuevaPelicula, setNuevaPelicula] = useState('')

  function toggleFavorita(id) {
    setPeliculas(peliculas.map(p =>
      p.id === id ? { ...p, esFavorita: !p.esFavorita } : p
    ))
  }

  function agregarPelicula() {
    if (nuevaPelicula.trim() === '') return
    setPeliculas([...peliculas, {
      id: Date.now(),
      titulo: nuevaPelicula,
      esFavorita: false
    }])
    setNuevaPelicula('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#121212',
      padding: '40px 20px',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#ffffff',
        fontSize: '32px',
        marginBottom: '40px',
        fontWeight: '700'
      }}>
        🎬 Mis Películas Favoritas
      </h1>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justifyContent: 'center',
        maxWidth: '900px',
        margin: '0 auto 40px'
      }}>
        {peliculas.map(p => (
          <Pelicula
            key={p.id}
            titulo={p.titulo}
            esFavorita={p.esFavorita}
            onToggle={() => toggleFavorita(p.id)}
          />
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'center'
      }}>
        <input
          type="text"
          value={nuevaPelicula}
          onChange={(e) => setNuevaPelicula(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && agregarPelicula()}
          placeholder="Agregar nueva película..."
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #444',
            background: '#1e1e1e',
            color: '#fff',
            fontSize: '14px',
            width: '260px',
            outline: 'none'
          }}
        />
        <button
          onClick={agregarPelicula}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            background: '#f5c518',
            color: '#121212',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          Añadir
        </button>
      </div>
    </div>
  )
}

export default App