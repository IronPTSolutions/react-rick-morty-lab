import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { ClipLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { getCharacter } from '../services/rm-service';

function CharacterDetailPage() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getCharacter(id)
      .then(data => setCharacter(data))
      .catch(() => toast.error('Error loading character details.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <ClipLoader size={60} color="#36d7b7" />
      </div>
    );
  }

  if (!character) return null;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <img src={character.image} alt={character.name} className="img-fluid rounded" />
        </div>
        <div className="col-md-8">
          <h2>{character.name}</h2>
          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Species:</strong> {character.species}</p>
          <p><strong>Gender:</strong> {character.gender}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Location:</strong> {character.location.name}</p>
        </div>
      </div>
    </div>
  );
}

export default CharacterDetailPage;
