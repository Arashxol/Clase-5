import React from 'react';

export function PrimerComponente() {
  return (
    <div style={{ marginBottom: '1rem', textAlign: 'left', background: '#000000ff', padding: '1rem', borderRadius: '8px' }}>
      <h2>¿Cómo usar la búsqueda binaria?</h2>
      <ul>
        <li>Escribe un párrafo en la caja de texto. Evita símbolos o caracteres especiales.</li>
        <li>La búsqueda binaria funciona sobre palabras ordenadas alfabéticamente.</li>
        <li>Escribe la palabra que deseas buscar exactamente como aparece en el párrafo.</li>
        <li>La búsqueda no distingue mayúsculas de minúsculas.</li>
        <li>Haz clic en "Buscar" para saber si la palabra está en el párrafo.</li>
      </ul>
    </div>
  );
}