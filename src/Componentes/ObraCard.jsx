import React from 'react';
import styles from './ObraCard.module.css';
import { Link } from 'react-router';

const ObraCard = ({ obra }) => {
  return (
    <li className={styles.lista}>
      <Link to={`/obra/${obra}`}>
        <img src={obra.primaryImage} alt={obra.title} />
      </Link>
    </li>
  );
};

export default ObraCard;
