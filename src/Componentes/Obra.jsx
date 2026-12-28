import React from 'react';
import styles from './Obra.module.css';
import { UserContext } from './UserContext';

const Obra = () => {
  const { obras, carregando, error, pages } = React.useContext(UserContext);

  return <div className={styles.obra}>Obra</div>;
};

export default Obra;
