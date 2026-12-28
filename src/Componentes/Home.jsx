import React from 'react';
import styles from './Home.module.css';
import ObraCard from './ObraCard';
import { UserContext } from './UserContext';

const Home = () => {
  const { obras, carregando, error, pages } = React.useContext(UserContext);

  if (carregando) return <div>Carregando...</div>;
  if (error) return <div>{error}</div>;
  if (obras.length === 0) return <div>Obras não encontradas</div>;
  return (
    <section>
      <div className="secao">
        <h1 className="titulo">Passeie pelo acervo</h1>
        <p className="descricao">
          Centenas de milhares de obras, de milhares de anos de história. Sem
          pressa, sem rumo: é só deixar o olho ir.
        </p>
      </div>
      <ul className={styles.obras}>
        {obras.map((obra) => (
          <ObraCard key={obra.objectID} obra={obra.objectID} />
        ))}
      </ul>
    </section>
  );
};

export default Home;
