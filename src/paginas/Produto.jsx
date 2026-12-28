import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useLoja, reais } from '../loja.jsx';
import { Voltar } from '../componentes.jsx';

const especificacoes = [
  ['Material', 'Pelúcia Premium + Fibra'],
  ['Altura', '≈ 25 cm'],
  ['Edição', 'Limitada'],
  ['Marca', 'BEAMDEEP'],
];

export default function Produto() {
  const { slug } = useParams();
  const { produtos } = useLoja();
  const produto = produtos.find((p) => p.slug === slug);
  if (!produto) return <Navigate to="/" replace />;
  return <Detalhes key={slug} produto={produto} />;
}

function Detalhes({ produto }) {
  const { adicionar } = useLoja();
  const [atual, setAtual] = useState(0);
  const { fotos } = produto;
  const mover = (passo) => setAtual((i) => (i + passo + fotos.length) % fotos.length);

  return (
    <>
      <Voltar para={`/colecao/${produto.marcaSlug}`} />
      <div className="product-detail-container">
        <div className="product-image-main">
          <div className="main-image-container">
            <button className="nav-btn prev-btn" onClick={() => mover(-1)}>←</button>
            <img id="mainProductImage" src={fotos[atual]} alt={produto.nome} />
            <button className="nav-btn next-btn" onClick={() => mover(1)}>→</button>
          </div>
          <div className="thumbnails">
            {fotos.map((foto, i) => (
              <img key={foto} src={foto} alt="" className={`thumb ${i === atual ? 'active' : ''}`} onClick={() => setAtual(i)} />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1>{produto.nome}</h1>
          <p className="product-price">{reais(produto.preco)}</p>
          <p className="description">{produto.descricao}</p>
          <button className="buy-button" onClick={() => adicionar(produto)}>Adicionar ao Carrinho</button>
          <div className="specs">
            <h3>Especificações</h3>
            {especificacoes.map(([nome, valor]) => (
              <div className="spec-item" key={nome}>
                <span>{nome}</span>
                <span>{valor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
