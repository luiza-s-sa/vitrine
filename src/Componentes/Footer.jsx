import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>
        Dados e imagens de domínio público da API de acervo do The Met. Projeto
        independente, sem ligação oficial com o museu.
      </p>
    </footer>
  );
};

export default Footer;
