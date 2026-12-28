import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLoja, reais } from './loja.jsx';

export function Cabecalho() {
  const { itens } = useLoja();
  const total = itens.reduce((soma, i) => soma + i.quantidade, 0);
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src="/png/beam.png" alt="Logo" style={{ height: '1em', width: 'auto' }} />
        BEAM<span>DEEP</span>
      </Link>
      <Link to="/carrinho" className="cart-btn">
        <img src="/png/saco.png" alt="" style={{ width: 40, height: 40 }} /> Carrinho ({total})
      </Link>
    </header>
  );
}

export function Voltar({ para = '/', children = 'Voltar à Loja' }) {
  return (
    <div className="container">
      <Link to={para} className="back-button voltar">← {children}</Link>
    </div>
  );
}

// Quantidade de vendas que enche a barra por completo
const META_DE_VENDAS = 400;

// Grade de cards com a janela flutuante de detalhes
export function Cards({ produtos }) {
  const [aberto, setAberto] = useState(null);
  const navegar = useNavigate();

  return (
    <>
      <div className="products-grid">
        {produtos.map((p) => {
          const progresso = Math.min(100, (p.vendidos / META_DE_VENDAS) * 100);
          return (
            <div className="product-card" key={p.id} onClick={() => setAberto(p)}>
              <div className="img-container">
                <img src={p.imagem} alt={p.nome} />
              </div>
              <div className="card-info">
                <h3 className="product-title">{p.nome}</h3>
                <p className="product-price">{reais(p.preco)}</p>
                <div className="progress-box">
                  <div className={`progress-bar ${progresso === 100 ? 'funded' : ''}`} style={{ width: `${progresso}%` }} />
                </div>
                <div className="progress-text">
                  <span><strong>{p.vendidos}</strong> vendidos</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {aberto && (
        <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && setAberto(null)}>
          <div className="modal-box">
            <button className="modal-close" onClick={() => setAberto(null)}>✕</button>
            <div className="modal-body">
              <div className="modal-img">
                <img src={aberto.imagem} alt={aberto.nome} />
              </div>
              <div className="modal-details">
                <h2>{aberto.nome}</h2>
                <p>{aberto.resumo}</p>
                <button className="btn-buy" onClick={() => navegar(`/produto/${aberto.slug}`)}>
                  Ver detalhes - {reais(aberto.preco)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
