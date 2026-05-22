import { useState, useEffect } from 'react';
import { listCharacters } from '../../../services/rm-service';
import CharacterItem from '../characters-item/CharacterItem';

function CharactersList() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    listCharacters().then(data => setCharacters(data));
  }, []);

  return (
    <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
      {characters.map(character => (
        <CharacterItem key={character.id} character={character} />
      ))}
    </div>
  );
}

export default CharactersList;
