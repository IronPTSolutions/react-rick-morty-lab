import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ClipLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { getCharacter } from '../services/rm-service';

function CharacterDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const data = await getCharacter(id);
        setCharacter(data);
      } catch {
        toast.error('Error loading character details.');
      }
    };

    fetchCharacter();
  }, [id]);

  if (!character) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <ClipLoader size={60} color="#36d7b7" />
      </div>
    );
  }

  const { name, image, status, species, gender, origin, location } = character;

  return (
    <div className="container mt-5" style={{ maxWidth: '720px' }}>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate('/')}>
        ← Back to list
      </button>
      <div className="card border-0 shadow-sm">
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={image}
              alt={name}
              className="img-fluid rounded-start"
              style={{ objectFit: 'cover', height: '100%', width: '100%' }}
            />
          </div>
          <div className="col-md-7 d-flex align-items-center">
            <div className="card-body p-4">
              <h2 className="card-title mb-3">{name}</h2>
              <ul className="list-unstyled mb-0">
                <li className="mb-2"><strong>Status:</strong> {status}</li>
                <li className="mb-2"><strong>Species:</strong> {species}</li>
                <li className="mb-2"><strong>Gender:</strong> {gender}</li>
                <li className="mb-2"><strong>Origin:</strong> {origin.name}</li>
                <li><strong>Location:</strong> {location.name}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CharacterDetailPage;
