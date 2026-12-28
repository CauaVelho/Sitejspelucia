import { useNavigate } from 'react-router-dom';
import { useLoja, reais } from '../loja.jsx';
import { Voltar } from '../componentes.jsx';

export default function Carrinho() {
  const { itens, remover } = useLoja();
  const navegar = useNavigate();
  const total = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);

  return (
    <>
      <Voltar />
      <div className="container">
        <h1 style={{ textAlign: 'center', margin: '10px 0 30px' }}>Seu Carrinho</h1>

        {itens.length === 0 && <p style={{ textAlign: 'center' }}>Seu carrinho está vazio.</p>}
        {itens.map((item) => (
          <div className="linha-carrinho" key={item.id}>
            <img src={item.imagem} alt={item.nome} />
            <div style={{ flex: 1 }}>
              <h3>{item.nome}</h3>
              <p>{reais(item.preco)} × {item.quantidade}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p><strong>{reais(item.preco * item.quantidade)}</strong></p>
              <button className="remover" onClick={() => remover(item.id)}>Remover</button>
            </div>
          </div>
        ))}

        <div style={{ textAlign: 'right', margin: '30px 0' }}>
          <h2>Total: {reais(total)}</h2>
          <button className="finalizar" style={{ width: 'auto' }} disabled={itens.length === 0} onClick={() => navegar('/finalizar')}>
            Finalizar Compra
          </button>
        </div>
      </div>
    </>
  );
}
