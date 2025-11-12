// src/components/CharacterCard.jsx
import React from 'react';
import './CharacterCard.css'; // Vamos criar este CSS

const CharacterCard = ({ name, role, city, image, bio }) => {
  return (
    <div className="gta-card">
      <div className="card-image-container">
        {/* Usamos a imagem passada via prop */}
        <img src={image} alt={name} className="card-image" />
        <h3 className="card-name">{name}</h3>
      </div>
      <div className="card-info">
        <p>
          <strong>Função:</strong> {role}
        </p>
        <p>
          <strong>Cidade Natal:</strong> {city}
        </p>
        <p className="card-bio">{bio}</p>
      </div>
    </div>
  );
};

export default CharacterCard;
