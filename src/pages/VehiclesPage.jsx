// src/pages/VehiclesPage.jsx
import React from 'react';
import '../App.css';

const VehiclesPage = () => {
  return (
    <div className="page-content">
      <h2>Garagem de Veículos (Top Tier)</h2>
      <p>Rápido. Furioso. Ilegal.</p>

      <div className="vehicle-card-container">
        <div className="vehicle-card">
          <h3>Infernus</h3>
          <p>O carro esportivo mais cobiçado.</p>
        </div>
        <div className="vehicle-card">
          <h3>Hunter</h3>
          <p>O helicóptero de combate final.</p>
        </div>
      </div>
    </div>
  );
};

export default VehiclesPage;
