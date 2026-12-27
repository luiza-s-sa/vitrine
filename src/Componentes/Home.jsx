import React from 'react';
import styles from './Home.module.css';

const Home = () => {
  const [obras, setObras] = React.useState(null);
  const [semResultados, setSemResultados] = React.useState(false);
  const [pages, setPages] = React.useState([1]);
  const [carregando, setCarregando] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    async function listarObras() {
      try {
        setError(null);
        setCarregando(true);
        setSemResultados(false);
        const responseIds = await fetch(
          'https://collectionapi.metmuseum.org/public/collection/v1.1/search?isHighlight=true&hasImages=true&q=*',
        );
        const jsonIds = await responseIds.json();
        if (!responseIds.ok) throw new Error(jsonIds.message);
        if (jsonIds.objectIDs?.length) {
          const selecaoObras = [...jsonIds.objectIDs];
          const listaIds = [];
          for (let i = 0; i < 20; i++) {
            if (selecaoObras.length === 0) break;
            // sortear uma posição na lista:
            const obraAleatoria = Math.floor(
              Math.random() * selecaoObras.length,
            );
            // pegar o item que está na posição sorteada e adicionar no array de obras sorteadas:
            const [obra] = selecaoObras.splice(obraAleatoria, 1);
            listaIds.push(obra);
          }

          const promises = listaIds.map(async (id) => {
            const responseObras = await fetch(
              `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
            );
            const jsonObra = await responseObras.json();
            if (!responseObras.ok) throw new Error(jsonObra.message);
            return jsonObra;
          });
          const resultados = await Promise.allSettled(promises);
          const obrasValue = resultados
            .filter((obra) => obra.status === 'fulfilled')
            .map((obraValue) => obraValue.value);
          if (obrasValue.length === 0)
            throw new Error('Nenhuma obra carregada');
          setObras(obrasValue);
          console.log(obrasValue);
        } else {
          setSemResultados(true);
        }
      } catch (err) {
        setError('Não foi possível carregar as obras');
        console.error(err);
      } finally {
        setCarregando(false);
      }
    }
    listarObras();
  }, []);

  return (
    <section>
      <div className="secao">
        <h1 className="titulo">Passeie pelo acervo</h1>
        <p className="descricao">
          Centenas de milhares de obras, de milhares de anos de história. Sem
          pressa, sem rumo: é só deixar o olho ir.
        </p>
      </div>
      <ul className={styles.obras}></ul>
      {semResultados && <div>Obras não encontradas</div>}
    </section>
  );
};

export default Home;
