import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LojaProvider } from './loja.jsx';
import { Cabecalho } from './componentes.jsx';
import Inicio from './paginas/Inicio.jsx';
import Colecao from './paginas/Colecao.jsx';
import Produto from './paginas/Produto.jsx';
import Carrinho from './paginas/Carrinho.jsx';
import Comprar from './paginas/Comprar.jsx';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <LojaProvider>
      <Cabecalho />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/colecao/:marca" element={<Colecao />} />
        <Route path="/produto/:slug" element={<Produto />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/finalizar" element={<Comprar />} />
        <Route path="*" element={<Inicio />} />
      </Routes>
    </LojaProvider>
  );
}
