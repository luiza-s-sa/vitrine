import React from 'react';

export const UserContext = React.createContext();

export const UserStorage = ({ children }) => {
  const [obras, setObras] = React.useState(null);
  const [pages, setPages] = React.useState([1]);
  const [carregando, setCarregando] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    async function listarObras() {
      try {
        setError(null);
        setCarregando(true);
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
            .map((obra) => obra.value)
            .filter((obra) => obra.primaryImageSmall);
          if (obrasValue.length === 0)
            throw new Error('Nenhuma obra carregada');
          setObras(obrasValue);
        } else {
          setObras([]);
        }
      } catch (err) {
        setError(
          'Não foi possível carregar as obras. Tente novamente mais tarde.',
        );
        console.error(err);
      } finally {
        setCarregando(false);
      }
    }
    listarObras();
  }, []);

  return (
    <UserContext.Provider value={{ obras, carregando, error, pages }}>
      {children}
    </UserContext.Provider>
  );
};
