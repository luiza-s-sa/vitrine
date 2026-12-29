import React from 'react';
import styles from './ObraCard.module.css';
import { Link } from 'react-router';

const ObraCard = ({ id, imagem, titulo }) => {
  function handleLoad(event) {
    event.target.style.opacity = 1;
  }

  return (
    <li>
      <Link to={`/obra/${id}`} className={styles.card}>
        <img
          src={imagem}
          alt={titulo}
          className={styles.img}
          onLoad={handleLoad}
        />
      </Link>
    </li>
  );
};

export default ObraCard;
