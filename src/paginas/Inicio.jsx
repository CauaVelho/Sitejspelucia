import { Link, useNavigate } from 'react-router-dom';
import { useLoja } from '../loja.jsx';
import { Cards } from '../componentes.jsx';

export default function Inicio() {
  const { marcas, produtos } = useLoja();
  const navegar = useNavigate();

  function filtrar(valor) {
    if (valor === 'funcional') navegar('/colecao/deltarune');
    if (valor === 'vendidos') navegar('/colecao/csm');
  }

  // Ordem original da página inicial: Pochita, Gilgamesh, Gojo
  const destaques = produtos.filter((p) => p.destaque);

  return (
    <div className="container">
      <section className="brands-section">
        <h4 className="brands-title">Produtos Oficiais</h4>
        <div className="brands-wrapper">
          {marcas.map((m) => (
            <div className="brand-item" key={m.slug}>
              <Link to={`/colecao/${m.slug}`}>{m.nome}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="filter-section">
        <h3 className="filter-title">Produtos Disponíveis</h3>
        <select className="select-custom" defaultValue="todos" onChange={(e) => filtrar(e.target.value)}>
          <option value="todos">Todos os Produtos</option>
          <option value="vendidos">Mais Vendidos</option>
          <option value="funcional">Lançamentos</option>
          <option value="ativos">Indisponíveis</option>
        </select>
      </section>

      <main>
        <Cards produtos={destaques} destaque />
      </main>
    </div>
  );
}
