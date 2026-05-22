import { useState, useEffect } from 'react';
import { ClipLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { listCharacters } from '../../../services/rm-service';
import CharacterItem from '../characters-item/character-item';

const STATUS_FILTERS = ['All', 'Alive', 'Dead', 'unknown'];

function CharactersList() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        const data = await listCharacters();
        setCharacters(data);
      } catch {
        toast.error('Error loading characters. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  const filtered = filter === 'All'
    ? characters
    : characters.filter(c => c.status === filter);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <ClipLoader size={60} color="#36d7b7" />
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex gap-2 justify-content-center my-3">
        {STATUS_FILTERS.map(status => (
          <button
            key={status}
            className={`btn btn-sm ${filter === status ? 'btn-dark' : 'btn-outline-dark'}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="d-flex flex-wrap gap-3 justify-content-center mt-2">
        {filtered.map(character => (
          <CharacterItem key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}

export default CharactersList;
