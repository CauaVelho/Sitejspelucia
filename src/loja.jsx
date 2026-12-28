// Estado compartilhado da loja: produtos (do banco), carrinho e aviso.
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const Loja = createContext(null);
export const useLoja = () => useContext(Loja);

export const reais = (valor) => `R$ ${valor.toFixed(2).replace('.', ',')}`;

const CHAVE = 'beamdeep-carrinho';

function lerCarrinho() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? [];
  } catch {
    return [];
  }
}

async function buscar(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(url);
  return resposta.json();
}

export function LojaProvider({ children }) {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState(false);
  const [carrinho, setCarrinho] = useState(lerCarrinho);
  const [aviso, setAviso] = useState(null);
  const relogio = useRef();

  function carregar() {
    return Promise.all([buscar('/api/marcas'), buscar('/api/produtos')])
      .then(([marcas, produtos]) => setDados({ marcas, produtos }))
      .catch(() => setErro(true));
  }

  useEffect(() => {
    carregar();
  }, []);

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(carrinho));
  }, [carrinho]);

  function adicionar(produto) {
    setCarrinho((itens) =>
      itens.some((i) => i.id === produto.id)
        ? itens.map((i) => (i.id === produto.id ? { ...i, quantidade: i.quantidade + 1 } : i))
        : [...itens, { id: produto.id, quantidade: 1 }],
    );
    setAviso(produto);
    clearTimeout(relogio.current);
    relogio.current = setTimeout(() => setAviso(null), 3000);
  }

  if (erro) return <p className="estado">Não foi possível falar com o banco de dados. Confira se o servidor está ligado.</p>;
  if (!dados) return <p className="estado">Carregando...</p>;

  // Junta o carrinho salvo com os dados atuais do banco
  const itens = carrinho.flatMap((i) => {
    const produto = dados.produtos.find((p) => p.id === i.id);
    return produto ? [{ ...produto, quantidade: i.quantidade }] : [];
  });

  const valor = {
    ...dados,
    itens,
    adicionar,
    recarregar: carregar,
    remover: (id) => setCarrinho((lista) => lista.filter((i) => i.id !== id)),
    esvaziar: () => setCarrinho([]),
  };

  return (
    <Loja.Provider value={valor}>
      {children}
      {aviso && (
        <div className="aviso-carrinho" role="status">
          <img src={aviso.imagem} alt="" />
          <span>{aviso.nome} foi adicionada ao carrinho!</span>
        </div>
      )}
    </Loja.Provider>
  );
}
