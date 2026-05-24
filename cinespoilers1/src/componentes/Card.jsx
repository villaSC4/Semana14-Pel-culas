import { useState } from 'react';

const Card = ({ img, titulo, genero, descripcion }) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="card">
      <div className="card-image" onClick={() => setShowInfo(!showInfo)}>
        <img src={img} alt={titulo} />
        {showInfo && (
          <div className="card-info-overlay">
            <h2>{titulo}</h2>
            <p className="gender"><strong>Género:</strong> {genero}</p>
            <p className="description"><strong>Descripción:</strong> {descripcion}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;