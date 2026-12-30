import React from 'react';
import styles from './Home.module.css';
import ObraCard from './ObraCard';
import { UserContext } from './UserContext';
import Carregando from './Interface/Carregando';

const Home = () => {
  const { obras, carregando, error, pages } = React.useContext(UserContext);

  console.log(obras);

  if (carregando) return <Carregando />;
  if (error) return <div className="naoEncontrado">{error}</div>;
  if (obras.length === 0)
    return <div className="naoEncontrado">Obras não encontradas.</div>;
  return (
    <section className={styles.container}>
      <div className="secao">
        <h1 className="titulo">Passeie pelo acervo</h1>
        <p className="descricao">
          Centenas de milhares de obras, de milhares de anos de história. Sem
          pressa, sem rumo: é só deixar o olho ir.
        </p>
      </div>
      <ul className={styles.gridObras}>
        {obras.map((obra) => (
          <ObraCard
            key={obra.objectID}
            id={obra.objectID}
            imagem={obra.primaryImageSmall}
            titulo={obra.title}
            {...obras}
          />
        ))}
      </ul>
      <button className={styles.btnCarregar}>Carregar mais obras</button>
    </section>
  );
};

export default Home;
