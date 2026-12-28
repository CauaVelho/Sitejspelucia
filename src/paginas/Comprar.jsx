import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoja, reais } from '../loja.jsx';
import { Voltar } from '../componentes.jsx';

const FRETE = 10;
const opcoes = [
  ['pix', 'PIX', 'Pague instantaneamente com QR Code'],
  ['cartao', 'Cartão de Crédito', 'Visa, Master, Elo'],
];

const formatarCEP = (texto) => texto.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2');

export default function Comprar() {
  const { itens, esvaziar, recarregar } = useLoja();
  const navegar = useNavigate();
  const [pagamento, setPagamento] = useState('pix');
  const [cep, setCep] = useState('');
  const [enviando, setEnviando] = useState(false);
  const subtotal = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);

  async function confirmar() {
    if (itens.length === 0) return alert('Seu carrinho está vazio!');
    if (cep.length < 9) return alert('Por favor, informe um CEP válido.');

    setEnviando(true);
    try {
      const resposta = await fetch('/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cep, pagamento, itens: itens.map(({ id, quantidade }) => ({ id, quantidade })) }),
      });
      const pedido = await resposta.json();
      if (!resposta.ok) throw new Error(pedido.erro);

      alert(`✅ Pedido nº ${pedido.id} realizado com sucesso!\n\nTotal: ${reais(pedido.total)}\nCEP: ${cep}\n\nObrigado por comprar na BEAMDEEP!`);
      esvaziar();
      await recarregar();
      navegar('/');
    } catch (erro) {
      alert(`Não foi possível fazer o pedido. ${erro.message}`);
      setEnviando(false);
    }
  }

  return (
    <>
      <Voltar para="/carrinho">Voltar ao Carrinho</Voltar>
      <h1 style={{ textAlign: 'center', margin: '10px 0' }}>Finalizar Compra</h1>

      <div className="checkout-container">
        <div className="checkout-summary">
          <h2>Resumo do Pedido</h2>
          {itens.map((i) => (
            <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '12px 0' }}>
              <span>{i.nome} × {i.quantidade}</span>
              <span>{reais(i.preco * i.quantidade)}</span>
            </div>
          ))}
          <hr />
          <div className="total">
            Subtotal: {reais(subtotal)}<br />
            Frete: {reais(FRETE)}<br />
            <strong>Total: {reais(subtotal + FRETE)}</strong>
          </div>
        </div>

        <div className="checkout-payment">
          <h2>Método de Pagamento</h2>
          {opcoes.map(([valor, titulo, texto]) => (
            <div key={valor} className={`payment-option ${pagamento === valor ? 'active' : ''}`} onClick={() => setPagamento(valor)}>
              <strong>{titulo}</strong><br />
              <small>{texto}</small>
            </div>
          ))}
          <div style={{ marginTop: 30 }}>
            <label htmlFor="cep">CEP para Entrega:</label><br />
            <input id="cep" type="text" placeholder="00000-000" value={cep} onChange={(e) => setCep(formatarCEP(e.target.value))} />
          </div>
          <button className="finalizar" style={{ marginTop: 30 }} disabled={enviando} onClick={confirmar}>
            Confirmar Pedido e Pagar
          </button>
        </div>
      </div>
    </>
  );
}
