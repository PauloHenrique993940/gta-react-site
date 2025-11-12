// src/pages/CharactersPage.jsx - ATUALIZADO
import React from 'react';
import CharacterCard from '../components/CharacterCard';
import '../App.css';

// Importe as imagens dos personagens (você precisa colocar os arquivos)
// import tommyImg from '../assets/tommy.jpg';
// import cjImg from '../assets/cj.jpg';
// import nikoImg from '../assets/niko.jpg';

const CharactersPage = () => {
  // Usando URLs de imagens fictícias (você deve substituir pelas suas)
  const characters = [
    {
      name: 'Tommy Vercetti',
      role: 'Protagonista / Mestre do Crime',
      city: 'Vice City',
      image: 'https://via.placeholder.com/300x350?text=TOMMY', // SUBSTITUA!
      bio: 'O Tubarão da Costa Leste que foi enviado para Vice City. Ele é implacável, ambicioso e tem o estilo dos anos 80.',
    },
    {
      name: 'Carl Johnson (CJ)',
      role: 'Protagonista / Gangster',
      city: 'Los Santos',
      image: 'https://via.placeholder.com/300x350?text=CJ', // SUBSTITUA!
      bio: 'Voltou para casa para se vingar e reerguer a Grove Street Families. Respeito é tudo para ele.',
    },
    {
      name: 'Niko Bellic',
      role: 'Protagonista / Veterano de Guerra',
      city: 'Liberty City',
      image: 'https://via.placeholder.com/300x350?text=NIKO', // SUBSTITUA!
      bio: 'Um imigrante sérvio que veio para a América em busca do Sonho Americano, mas só encontrou a criminalidade.',
    },
  ];

  return (
    <div className="page-content">
      <h2>Lista de Personagens Lenda</h2>
      <p>Conheça os criminosos que fizeram história:</p>

      <div className="characters-grid">
        {characters.map((char, index) => (
          <CharacterCard
            key={index}
            name={char.name}
            role={char.role}
            city={char.city}
            image={char.image}
            bio={char.bio}
          />
        ))}
      </div>
    </div>
  );
};

export default CharactersPage;
