import { useState } from 'react'
import Header from './components/Header'
import Modal from './components/Modal'
import FormLogin from './components/FormLogin'
import FormRegistro from './components/FormRegistro'
import FormDatos from './components/FormDatos'
import './App.css'
import Catalogo from './components/Catalogo';
import type { Producto } from './types/catalogo';

function App() {
  const [sesionIniciada, setSesionIniciada] = useState(false)
  const [modal, setModal] = useState<'login' | 'registro' | 'datos' | null>(null)

  const cerrarModal = () => setModal(null)
  const productosPrueba: Producto[] = [{
    id: 1,
    nombre: "ZuñiFly 777",
    descripcion: "Avioneta anfibia bla bla bla",
    precio: 420,
    stock: 10,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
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
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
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
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
    activo: true,
    categoriaId: 5,
    categoriaNombre: "Aviones de Carga"
  },
  {
    id: 4,
    nombre: "TurboPlane 3000",
    descripcion: "Avion de carga de alta velocidad",
    precio: 420,
    stock: 5,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
    activo: true,
    categoriaId: 5,
    categoriaNombre: "Aviones de Carga"
  },
  {
    id: 4,
    nombre: "TurboPlane 3000",
    descripcion: "Avion de carga de alta velocidad",
    precio: 420,
    stock: 5,
    imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
    activo: true,
    categoriaId: 5,
    categoriaNombre: "Aviones de Carga"
  }
  ];

  return (
    <>
      <Header
        sesionIniciada={sesionIniciada}
        onUsuarioClick={() => setModal(sesionIniciada ? 'datos' : 'login')}
      />
      <Catalogo productos={productosPrueba} />

      <Modal abierto={modal === 'login'} titulo="Identifícate" onCerrar={cerrarModal}>
        {/* TODO: conectar el hook de login */}
        <FormLogin
          onEnviar={(datos) => console.log('login', datos)}
          onIrARegistro={() => setModal('registro')}
        />
      </Modal>

      <Modal abierto={modal === 'registro'} titulo="Crear cuenta" onCerrar={cerrarModal}>
        {/* TODO: conectar el hook de registro */}
        <FormRegistro
          onEnviar={(datos) => console.log('registro', datos)}
          onIrALogin={() => setModal('login')}
        />
      </Modal>

      <Modal abierto={modal === 'datos'} titulo="Datos personales" onCerrar={cerrarModal}>
        {/* TODO: precargar con los datos reales del usuario y conectar el hook */}
        <FormDatos
          datosIniciales={{ nombre: '', apellidos: '', correo: '', telefono: '' }}
          onEnviar={(datos) => console.log('datos', datos)}
        />
      </Modal>
    </>

    
  )
}

export default App
