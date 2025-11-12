// src/App.jsx - Atualizado

import React, { useState } from 'react'; // Importe useState
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// ... (outros imports de pages)
import HomePage from './pages/HomePage';
import CharactersPage from './pages/CharactersPage';
import VehiclesPage from './pages/VehiclesPage';
import './App.css';
import './components/GtaButton.css';

// Componente de Navegação
const GtaNavBar = () => (
  <nav className="gta-navbar">
    <Link to="/" className="nav-item">
      🏠 HOME
    </Link>
    <Link to="/personagens" className="nav-item">
      👤 PERSONAGENS
    </Link>
    <Link to="/veiculos" className="nav-item">
      🚗 VEÍCULOS
    </Link>
  </nav>
);

// NOVO: Componente do Placar (HUD)
const GtaHUD = ({ cash, wantedLevel }) => {
  // Cria as estrelas de procurado
  const renderStars = () => {
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += i < wantedLevel ? '★' : '☆';
    }
    return stars;
  };

  return (
    <div className="gta-hud">
      <div className="hud-item">$ {cash.toLocaleString('en-US')}</div>
      <div className="wanted-stars">{renderStars()}</div>
      <div className="hud-item">🕒 17:35</div>
    </div>
  );
};

function App() {
  // 1. Gerenciamento de Estado para Cash e Nível de Procurado
  const [cash, setCash] = useState(85000);
  const [wantedLevel, setWantedLevel] = useState(2); // De 0 a 5

  return (
    <Router>
      <div className="gta-container">
        {/* 2. Adiciona o HUD acima do Header */}
        <GtaHUD cash={cash} wantedLevel={wantedLevel} />

        <header className="gta-header">
          <h1>Vice City Stories</h1>
        </header>

        <GtaNavBar />

        <main className="gta-main-content">
          {/* Exemplo de interatividade: Botão para simular ganho de dinheiro na Home Page */}
          <Routes>
            {/* 3. Passa a função setCash como prop para a Home Page */}
            <Route path="/" element={<HomePage setCash={setCash} />} />
            <Route path="/personagens" element={<CharactersPage />} />
            <Route path="/veiculos" element={<VehiclesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
