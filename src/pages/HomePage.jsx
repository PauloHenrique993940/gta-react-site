// src/pages/HomePage.jsx - ATUALIZADO
import React from 'react';
import GtaButton from '../components/GtaButton';
import '../App.css';

// Recebe setCash como uma prop
const HomePage = ({ setCash }) => {
  const completeMission = () => {
    // Adiciona $15.000 ao cash atual
    setCash((prevCash) => prevCash + 15000);
    alert('Missão Concluída! Você ganhou $15.000!');
  };

  return (
    <div className="page-content">
      <h2>Vice City: Where the Danger Meets the Glamour</h2>
      <p>
        Navegue pelas seções abaixo ou comece uma missão para ganhar dinheiro:
      </p>

      <div className="button-group">
        <GtaButton
          label="Personagens"
          onClick={() => (window.location.href = '/personagens')}
          icon="👤"
        />
        <GtaButton
          label="Veículos"
          onClick={() => (window.location.href = '/veiculos')}
          icon="🚗"
        />
        {/* NOVO BOTÃO: Usa a função setCash */}
        <GtaButton
          label="Concluir Missão (+$)"
          onClick={completeMission}
          icon="💰"
        />
      </div>
    </div>
  );
};

export default HomePage;
