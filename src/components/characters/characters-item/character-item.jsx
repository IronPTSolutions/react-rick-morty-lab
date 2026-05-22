import { Link } from 'react-router';

function CharacterItem({ character }) {
  return (
    <div className="card" style={{ width: '18rem' }}>
      <img src={character.image} className="card-img-top" alt={character.name} />
      <div className="card-body">
        <h5 className="card-title">{character.name}</h5>
        <p className="card-text">
          <span>{character.status}</span> — <span>{character.species}</span>
        </p>
        <Link to={`/characters/${character.id}`} className="btn btn-sm btn-outline-secondary">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

export default CharacterItem;
