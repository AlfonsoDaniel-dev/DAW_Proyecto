import { useState } from 'react'
import Header from './components/Header'
import './App.css'
import Catalogo from './components/Catalogo';
import type { Producto } from './types/catalogo';

function App() {
  const [sesionIniciada, setSesionIniciada] = useState(false)
  const productosPrueba: Producto[] = [{
    id: 1,
    nombre: "ZuñiFly 777",
    descripcion: "Avioneta anfibia bla bla bla",
    precio: 420,
    stock: 10,
    imagenUrl: "https://example.com/zuniFlyImage",
    activo: true,
    categoriaId: 7,
    categoriaNombre: "Avionetas"
  },
  {
    id: 2,
    nombre: "LuisMi Flyer",
    descripcion: "Avion Comercial de Pasajeros",
    precio: 800,
    stock: 0,
    imagenUrl: "https://example.com/zuniFlyImage",
    activo: true,
    categoriaId: 6,
    categoriaNombre: "Aviones Comerciales"
  },
  {
    id: 3,
    nombre: "TurboPlane 3000",
    descripcion: "Avion de carga de alta velocidad",
    precio: 420,
    stock: 5,
    imagenUrl: "https://example.com/zuniFlyImage",
    activo: true,
    categoriaId: 5,
    categoriaNombre: "Aviones de Carga"
  }
  ];

  return (
    <>
      <Header sesionIniciada={sesionIniciada}/>
      <Catalogo productos={productosPrueba} />
    </>

    
  )
}

export default App
