import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLoja } from '../loja.jsx';
import { Cards, Voltar } from '../componentes.jsx';

export default function Colecao() {
  const { marca } = useParams();
  // key: reinicia o filtro quando a coleção do endereço muda
  return <Filtro key={marca} inicial={marca} />;
}

function Filtro({ inicial }) {
  const { marcas, produtos } = useLoja();
  const [marcadas, setMarcadas] = useState([inicial]);

  const alternar = (slug) =>
    setMarcadas((lista) => (lista.includes(slug) ? lista.filter((s) => s !== slug) : [...lista, slug]));

  const visiveis = produtos.filter((p) => marcadas.includes(p.marcaSlug));
  const unica = marcadas.length === 1 && marcas.find((m) => m.slug === marcadas[0]);

  return (
    <>
      <Voltar />
      <div className="category-page">
        <aside className="sidebar">
          <h3>Filtros</h3>
          <div className="filter-group">
            <strong>Product Type</strong>
            <br />
            <br />
            {marcas.map((m) => (
              <label key={m.slug}>
                <input type="checkbox" checked={marcadas.includes(m.slug)} onChange={() => alternar(m.slug)} /> {m.nome}
              </label>
            ))}
          </div>
        </aside>

        <section className="products-area">
          <h1>{unica ? `${unica.nome} Collection` : 'Produtos Selecionados'}</h1>
          {visiveis.length > 0 ? <Cards produtos={visiveis} /> : <p>Marque uma caixa do filtro para ver os produtos.</p>}
        </section>
      </div>
    </>
  );
}
