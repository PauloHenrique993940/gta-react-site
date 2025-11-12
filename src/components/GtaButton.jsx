// src/components/GtaButton.jsx

import React from 'react';
import './GtaButton.css'; // Vamos criar este arquivo de CSS

// Componente funcional que recebe props
const GtaButton = ({ label, onClick, icon }) => {
  return (
    <button className="gta-button" onClick={onClick}>
      {/* Se houver um ícone, mostre-o */}
      {icon && <span className="gta-button-icon">{icon}</span>}
      {label}
    </button>
  );
};

export default GtaButton;
