const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalImgSrc = document.getElementById('modalImgSrc');
const modalPriceBtn = document.getElementById('modalPriceBtn');

function abrirJanelaFlutuante(nome, preco, imgUrl, descricao, Urlproduto) {
    modalTitle.textContent = nome;
    modalDescription.textContent = descricao;
    modalImgSrc.src = imgUrl;
    modalPriceBtn.textContent = `Ver detalhes - ${preco}`;
    modalPriceBtn.onclick = function() {
        window.location.href=Urlproduto;
    };
    modal.classList.add('active');
}

function fecharJanelaFlutuante(event) {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
}

function forçarFechar() {
    modal.classList.remove('active');
}





// ====================== CARRINHO DE COMPRAS ======================
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Atualiza o número no ícone do carrinho
function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    const cartCounts = document.querySelectorAll('#cart-count');
    cartCounts.forEach(el => {
        el.textContent = totalItens;
    });
}

// Adicionar produto ao carrinho
function adicionarAoCarrinho(nome, preco, imgUrl) {
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            nome: nome,
            preco: parseFloat(preco.replace('R$', '').replace(',', '.')),
            img: imgUrl,
            quantidade: 1
        });
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContadorCarrinho();
    
    mostrarAviso(nome, imgUrl);
}

// ====================== GALERIA (mantida) ======================
let currentImageIndex = 0;

function updateGallery() {
    const thumbs = document.querySelectorAll('.thumb');
    if (thumbs.length === 0) return;
    document.getElementById('mainProductImage').src = thumbs[currentImageIndex].src;
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentImageIndex));
}

function changeImage(i) { currentImageIndex = i; updateGallery(); }
function nextImage() { 
    const thumbs = document.querySelectorAll('.thumb');
    currentImageIndex = (currentImageIndex + 1) % thumbs.length;
    updateGallery();
}
function prevImage() { 
    const thumbs = document.querySelectorAll('.thumb');
    currentImageIndex = (currentImageIndex - 1 + thumbs.length) % thumbs.length;
    updateGallery();
}

// ====================== AVISO NO TOPO DA TELA ======================
function mostrarAviso(nome, imgUrl) {
    document.querySelector('.aviso-carrinho')?.remove();

    const aviso = document.createElement('div');
    aviso.className = 'aviso-carrinho';
    aviso.setAttribute('role', 'status');

    const img = document.createElement('img');
    img.src = imgUrl;
    img.alt = '';
    const texto = document.createElement('span');
    texto.textContent = `${nome} foi adicionada ao carrinho!`;

    aviso.append(img, texto);
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 3000);
}

// ====================== FILTRO POR MARCA ======================
const produtos = [
    {
        "marca": "csm",
        "nome": "Pelúcia Pochita",
        "preco": "R$ 89,99",
        "img": "png/pochita.png",
        "desc": "Pochita o ser mais fofo de Chainsaw Man...",
        "url": "pochita.html",
        "barra": 85,
        "vendidos": 170
    },
    {
        "marca": "csm",
        "nome": "Pelúcia Denji",
        "preco": "R$99,99",
        "img": "png/denji.jpg",
        "desc": "Adquira agora essa pelúcia exclusiva de Chainsaw Man...",
        "url": "denji.html",
        "barra": 50,
        "vendidos": 73
    },
    {
        "marca": "csm",
        "nome": "Pelúcia Reze",
        "preco": "R$ 109,99",
        "img": "png/reze.jpg",
        "desc": "Reze, a mais amada e popular entre os fãs...",
        "url": "reze.html",
        "barra": 85,
        "vendidos": 80
    },
    {
        "marca": "fateSG",
        "nome": "Pelúcia Gilgamesh",
        "preco": "R$ 100,99",
        "img": "png/gilgamesh.png",
        "desc": "O maior rei de toda Babilônia, agora disponivel ...",
        "url": "gilgamesh.html",
        "barra": 85,
        "vendidos": 170
    },
    {
        "marca": "fateSG",
        "nome": "Pelúcia Oberon",
        "preco": "R$90,99",
        "img": "png/oberon.jpg",
        "desc": "Adquira agora o grande Rei das Fadas,Oberon...",
        "url": "oberon.html",
        "barra": 50,
        "vendidos": 73
    },
    {
        "marca": "jjk",
        "nome": "Pelúcia Satoru Gojo",
        "preco": "R$ 120,00",
        "img": "png/gojo.png",
        "desc": "Entre o ceús e a terra, ele pode ser seu! ...",
        "url": "gojo.html",
        "barra": 85,
        "vendidos": 170
    },
    {
        "marca": "jjk",
        "nome": "Pelúcia Nanami Kento",
        "preco": "R$108,99",
        "img": "png/nanami.webp",
        "desc": "Adquira agora essa pelúcia exclusiva do Nanami ...",
        "url": "nanami.html",
        "barra": 50,
        "vendidos": 73
    },
    {
        "marca": "jjk",
        "nome": "Pelúcia Yuji Itadori",
        "preco": "R$ 110,00",
        "img": "png/itadori.webp",
        "desc": "Itadori Yuji um dos protagonista mais famoso da atualidade...",
        "url": "itadori.html",
        "barra": 85,
        "vendidos": 80
    },
    {
        "marca": "deltarune",
        "nome": "Pelúcia Kris",
        "preco": "R$ 100,00",
        "img": "png/kris.jpg",
        "desc": "Kris,o protagonista do jogo Deltarune...",
        "url": "kris.html",
        "barra": 85,
        "vendidos": 170
    },
    {
        "marca": "deltarune",
        "nome": "Pelúcia Ralsei",
        "preco": "R$130,00",
        "img": "png/ralsei.png",
        "desc": "Adquira agora essa pelúcia do Ralsei, um dos personagens...",
        "url": "ralsei.html",
        "barra": 50,
        "vendidos": 73
    }
];

function renderizarCatalogo() {
    const catalogo = document.getElementById('catalogo');
    if (!catalogo) return;

    const caixas = [...document.querySelectorAll('.filtro-marca')];
    const marcadas = caixas.filter(c => c.checked);
    const titulo = document.querySelector('.products-area h1');
    titulo.textContent = marcadas.length === 1
        ? `${marcadas[0].parentElement.textContent.trim()} Collection`
        : 'Produtos Selecionados';

    catalogo.innerHTML = '';
    const visiveis = produtos.filter(p => marcadas.some(c => c.value === p.marca));
    if (visiveis.length === 0) {
        catalogo.textContent = 'Marque uma caixa do filtro para ver os produtos.';
        return;
    }

    visiveis.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => abrirJanelaFlutuante(p.nome, p.preco, p.img, p.desc, p.url);
        card.innerHTML = `
            <div class="img-container"><img src="${p.img}" alt="${p.nome}"></div>
            <div class="card-info">
                <h3 class="product-title">${p.nome}</h3>
                <p class="product-price">${p.preco}</p>
                <div class="progress-box"><div class="progress-bar" style="width: ${p.barra}%;"></div></div>
                <div class="progress-text"><span><strong>${p.vendidos}</strong> vendidos</span></div>
            </div>`;
        catalogo.appendChild(card);
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    atualizarContadorCarrinho();
    updateGallery();
    document.querySelectorAll('.filtro-marca').forEach(c => c.addEventListener('change', renderizarCatalogo));
    renderizarCatalogo();
});
