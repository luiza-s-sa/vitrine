import { HashRouter, Route, Routes } from 'react-router';
import './App.css';
import Home from './Componentes/Home';
import Explorar from './Componentes/Explorar';
import Favoritos from './Componentes/Favoritos';
import Header from './Componentes/Header';
import Footer from './Componentes/Footer';
import ObraCard from './Componentes/ObraCard';
import { UserStorage } from './Componentes/UserContext';
import Obra from './Componentes/Obra';

function App() {
  return (
    <HashRouter>
      <UserStorage>
        <div className="container">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explorar" element={<Explorar />} />
              <Route path="/favoritos" element={<Favoritos />} />
              <Route path="/obra/:id" element={<Obra />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </UserStorage>
    </HashRouter>
  );
}

export default App;
