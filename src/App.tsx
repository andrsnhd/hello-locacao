import { useState } from 'react'

function App() {
  const [contador, setContador] = useState(0)

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Hello World - Sistema de Locação 🚀</h1>
      <p>Nosso front-end React + TypeScript já está integrado ao CI/CD!</p>
      <p>THE QUICK BROWN FOX JUMPED OVER A LAZY DOG</p>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={() => setContador(contador + 1)}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Cliques no teste: {contador}
        </button>
      </div>
    </div>
  )
}

export default App