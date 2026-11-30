import { useState } from 'react'
import Header from './components/Header'
import './App.css'

function App() {
  const [sesionIniciada, setSesionIniciada] = useState(false)

  return (
    <>
      <Header sesionIniciada={sesionIniciada}/>
    </>
  )
}

export default App
