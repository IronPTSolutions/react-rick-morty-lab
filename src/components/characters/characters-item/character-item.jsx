import { Link } from 'react-router';

function CharacterItem({ character: { id, name, image, status, species } }) {
  return (
    <div className="card" style={{ width: '18rem' }}>
      <img src={image} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">
          <span>{status}</span> — <span>{species}</span>
        </p>
        <Link to={`/characters/${id}`} className="btn btn-sm btn-outline-secondary">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

export default CharacterItem;
