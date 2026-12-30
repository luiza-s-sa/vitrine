import React from 'react';
import styles from './ObraCard.module.css';
import { Link } from 'react-router';

const ObraCard = ({ id, imagem, titulo }) => {
  const [carregou, setCarregou] = React.useState(false);

  return (
    <li>
      <Link to={`/obra/${id}`} className={styles.card}>
        <div className={styles.containerImg}>
          {!carregou && <div className={styles.skeleton}></div>}
          <img
            src={imagem}
            alt={titulo ? titulo : 'Obra sem título'}
            className={
              carregou ? `${styles.img} ${styles.carregou}` : styles.img
            }
            onLoad={() => setCarregou(true)}
          />
        </div>
      </Link>
    </li>
  );
};

export default ObraCard;
