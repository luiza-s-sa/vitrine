import { HashRouter, Route, Routes } from 'react-router';
import './App.css';
import Home from './Componentes/Home';
import Explorar from './Componentes/Explorar';
import Favoritos from './Componentes/Favoritos';
import Header from './Componentes/Header';
import Footer from './Componentes/Footer';

function App() {
  return (
    <HashRouter>
      <div className="container">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explorar" element={<Explorar />} />
            <Route path="/favoritos" element={<Favoritos />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
