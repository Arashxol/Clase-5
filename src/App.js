import logo from './logo.svg';
import './App.css';
import { CajaParrafo, CajaBusqueda } from './componentes/BusquedaBinaria';
import { PrimerComponente } from './componentes/PrimerComponente';

import React, { useState } from 'react';

function App() {
  const [parrafo, setParrafo] = useState('');

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>react</p>
        <PrimerComponente />
        <CajaParrafo parrafo={parrafo} setParrafo={setParrafo} />
        <CajaBusqueda parrafo={parrafo} />
      </header>
    </div>
  );
}

export default App;