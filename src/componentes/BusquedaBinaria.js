import React, { useState } from 'react';

export function CajaParrafo({ parrafo, setParrafo }) {
  return (
    <div>
      <label>Escribe un párrafo:</label>
      <textarea
        value={parrafo}
        onChange={e => setParrafo(e.target.value)}
        rows={4}
        cols={40}
      />
    </div>
  );
}

export function CajaBusqueda({ parrafo }) {
  const [palabra, setPalabra] = useState('');
  const [resultado, setResultado] = useState(null);

  function busquedaBinaria(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
    return -1;
  }

  function buscarPalabra() {
 
    const palabras = parrafo
      .replace(/[.,;:!?]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .map(p => p.toLowerCase())
      .sort();

    const index = busquedaBinaria(palabras, palabra.toLowerCase());
    setResultado(index !== -1 ? 'si' : 'no');
  }

  return (
    <div>
      <label>Palabra a buscar:</label>
      <input
        type="text"
        value={palabra}
        onChange={e => setPalabra(e.target.value)}
      />
      <button onClick={buscarPalabra}>Buscar</button>
      {resultado && <p>{resultado}</p>}
    </div>
  );
}