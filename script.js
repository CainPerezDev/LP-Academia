/* ==========================================================================
   ÍNDICE
   1. CONFIG      <- dados da loja, frete e intensidade dos efeitos
   2. PRODUTOS    <- nomes, preços, sabores e textos
   3. Ferramentas
   4. Textos do palco e troca de produto/sabor
   5. Cards que se montam com fragmentos
   6. Sacola e compra
   7. Cena 3D
   8. Início
   Para o dia a dia, você só precisa mexer nas partes 1 e 2.
   ========================================================================== */


/* ==========================================================================
   1. CONFIG
   ========================================================================== */
const CONFIG = {
  marca: 'CARGA',

  // Só números: 55 + DDD + número. Exemplo de formato: 55DDNNNNNNNNN
  whatsapp: '5500000000000',

  loja: {
    endereco: 'Praça da Sé, São Paulo, SP',                  // EXEMPLO: troque pelo seu
    horario: 'Segunda a sexta, 9h às 19h. Sábado, 9h às 14h.' // EXEMPLO
  },

  // Frete por estado. "outros" vale para quem não está em nenhuma lista. (valores de EXEMPLO)
  frete: {
    gratisAcimaDe: 299,
    faixas: [
      { estados: ['SP'], valor: 14.9, prazo: '1 a 3 dias úteis' },
      { estados: ['RJ', 'MG', 'ES', 'PR', 'SC', 'RS'], valor: 22.9, prazo: '3 a 6 dias úteis' }
    ],
    outros: { valor: 34.9, prazo: '5 a 10 dias úteis' }
  },

  efeitos: {
    particulas: 850,          // partículas que circulam o mouse (computador)
    particulasCelular: 380,
    fragmentos: 760,          // pedaços de ferro do fundo (computador)
    fragmentosCelular: 330,
    ingredientes: 15,         // pedaços que voam ao trocar de sabor
    ingredientesCelular: 9,
    luzDoMouse: 34,           // força da luz que acompanha o mouse
    forcaDoMouse: 1.0,        // quanto os fragmentos fogem do mouse
    velocidadeParticulas: 1.0
  }
};


/* ==========================================================================
   2. PRODUTOS
   "ingrediente" define o que voa do pote. Opções prontas:
   chocolate, morango, baunilha, cookies, cristal, limao, melancia, uva
   Preços e valores nutricionais são de EXEMPLO: use os do seu rótulo.
   ========================================================================== */
const PRODUTOS = [
  {
    id: 'whey',
    nome: 'Whey Protein',
    palavra: 'Whey',                     // palavra gigante do fundo
    largura: 125,                        // largura da letra gigante (50 a 125)
    peso: '900 g',
    preco: 149.9,
    chamada: 'Proteína para depois da última série.',
    detalhe: '24 g de proteína por dose. Pote de 900 g, com 30 doses.',
    quando: 'Depois do treino ou para completar a proteína do dia.',
    pote: { raio: 0.82, altura: 2.05, corpo: '#0c0c0d', tampa: '#c20f1b', texto: '#ffffff', destaque: '#d2a94f' },
    etapas: [
      ['Abriu, já era', 'Tampa de rosca larga com lacre por baixo. Se o lacre chegou inteiro, ninguém mexeu antes de você.'],
      ['30 g na medida', 'Um medidor cheio entrega 24 g de proteína. São 30 doses no pote.'],
      ['Só bater e tomar', 'Misture com 200 ml de água ou leite. Pó fino, sem precisar de liquidificador.']
    ],
    sabores: [
      { id: 'chocolate', nome: 'Chocolate', cor: '#5a2d17', po: '#7b4a2c', ingrediente: 'chocolate' },
      { id: 'morango', nome: 'Morango', cor: '#d8344c', po: '#eda3ae', ingrediente: 'morango' },
      { id: 'baunilha', nome: 'Baunilha', cor: '#e3c98c', po: '#f2e4c0', ingrediente: 'baunilha' },
      { id: 'cookies', nome: 'Cookies', cor: '#8d8a88', po: '#cfc8c0', ingrediente: 'cookies' }
    ]
  },
  {
    id: 'creatina',
    nome: 'Creatina',
    palavra: 'Creatina',
    largura: 78,
    peso: '300 g',
    preco: 89.9,
    chamada: 'Todo dia, até no dia de descanso.',
    detalhe: '3 g de creatina por dose. Pote de 300 g, com 100 doses.',
    quando: 'Todos os dias, no horário que você não esquece.',
    pote: { raio: 0.86, altura: 1.35, corpo: '#d4d6da', tampa: '#111113', texto: '#0b0b0c', destaque: '#c20f1b' },
    etapas: [
      ['Fecha bem', 'Creatina puxa umidade. A tampa veda o pote para o pó não empedrar no armário.'],
      ['3 g por dia', 'Uma medida rasa por dia. O pote rende 100 doses, mais de três meses.'],
      ['Um ingrediente', 'Creatina monohidratada. Misture na água, no suco ou junto com o whey.']
    ],
    sabores: [
      { id: 'natural', nome: 'Sem sabor', cor: '#c9ced6', po: '#f4f5f7', ingrediente: 'cristal' },
      { id: 'limao', nome: 'Limão', cor: '#a9c62f', po: '#e6efb4', ingrediente: 'limao' }
    ]
  },
  {
    id: 'pre',
    nome: 'Pré-treino',
    palavra: 'Pré-treino',
    largura: 60,
    corPalavra: '#ecece9',               // opcional: sem esta linha a palavra fica vermelha
    peso: '300 g',
    preco: 119.9,
    chamada: 'Para o dia em que a barra parece mais pesada.',
    detalhe: '200 mg de cafeína por dose. Pote de 300 g, com 30 doses.',
    quando: 'Cerca de 30 minutos antes do treino.',
    pote: { raio: 0.68, altura: 1.75, corpo: '#b30d18', tampa: '#0d0d0e', texto: '#ffffff', destaque: '#e2bd68' },
    etapas: [
      ['Abra antes de sair', 'Tome cerca de 30 minutos antes do treino, que é o tempo de chegar e aquecer.'],
      ['10 g, sem dobrar', 'Cada medida tem 200 mg de cafeína. Comece com meia dose e não passe de uma por dia.'],
      ['Gelado fica melhor', 'Misture com 250 ml de água bem gelada e beba na hora.']
    ],
    sabores: [
      { id: 'melancia', nome: 'Melancia', cor: '#e23a48', po: '#f2a0a6', ingrediente: 'melancia' },
      { id: 'uva', nome: 'Uva', cor: '#6b2f8f', po: '#b48cc9', ingrediente: 'uva' },
      { id: 'limao', nome: 'Limão', cor: '#a9c62f', po: '#e2edab', ingrediente: 'limao' }
    ]
  }
];


/* ==========================================================================
   3. FERRAMENTAS
   ========================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const dinheiro = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const misturar = (a, b, t) => a + (b - a) * t;
const suave = (a, b, v) => { const t = limitar((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const sorteio = (a = 0, b = 1) => a + Math.random() * (b - a);
const modulo = (n, m) => ((n % m) + m) % m;
// Protege contra código malicioso quando mostramos algo digitado pelo cliente
const seguro = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const MENOS_MOVIMENTO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CELULAR = matchMedia('(max-width: 760px), (pointer: coarse)').matches;

let avisoTempo;
function avisar(texto) {
  const el = $('[data-aviso]');
  el.textContent = texto;
  el.classList.add('visivel');
  clearTimeout(avisoTempo);
  avisoTempo = setTimeout(() => el.classList.remove('visivel'), 3500);
}

function abrirWhatsapp(mensagem) {
  if (/^550+$/.test(CONFIG.whatsapp)) {
    avisar('Falta colocar o número da loja em CONFIG.whatsapp, no script.js.');
    return false;
  }
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener');
  return true;
}

const linkMapa = endereco => `https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed`;


/* ==========================================================================
   4. TEXTOS DO PALCO E TROCA DE PRODUTO/SABOR
   ========================================================================== */
const estado = {
  produto: 0,                                  // posição na lista PRODUTOS
  sabores: PRODUTOS.map(() => 0)               // sabor escolhido de cada produto
};
let cena = null;                               // preenchida na parte 8

const produtoAtual = () => PRODUTOS[estado.produto];
const saborAtual = () => produtoAtual().sabores[estado.sabores[estado.produto]];

function ajustarPalavra() {
  // Aumenta ou diminui a palavra gigante até ela ocupar a largura da tela
  const el = $('[data-palavra]');
  const medida = 200;
  el.style.fontSize = medida + 'px';
  const porLargura = medida * (innerWidth * (CELULAR ? .92 : .9)) / el.offsetWidth;
  el.style.fontSize = Math.min(porLargura, innerHeight * .74) + 'px';
}

function desenharPalco() {
  const p = produtoAtual(), s = saborAtual();
  const palavra = $('[data-palavra]');
  palavra.textContent = p.palavra;
  palavra.style.fontStretch = p.largura + '%';
  palavra.style.color = p.corPalavra ?? '';
  ajustarPalavra();
  $('[data-chamada]').textContent = p.chamada;
  $('[data-detalhe]').textContent = p.detalhe;
  $('[data-preco]').textContent = dinheiro(p.preco);
  document.documentElement.style.setProperty('--sabor', s.cor);

  $('[data-abas]').innerHTML = PRODUTOS.map((x, i) =>
    `<button type="button" data-ir="${i}" aria-pressed="${i === estado.produto}">${x.nome}</button>`).join('');
  $('[data-sabores]').innerHTML = p.sabores.map((x, i) =>
    `<button type="button" data-sabor="${i}" style="--cor:${x.cor}" aria-pressed="${i === estado.sabores[estado.produto]}">${x.nome}</button>`).join('');
  $$('[data-etapa]').forEach((el, i) => {
    el.innerHTML = `<h2>${p.etapas[i][0]}</h2><p>${p.etapas[i][1]}</p>`;
  });
}

// direcao: +1 próximo, -1 anterior. Sem direção, vai pelo caminho mais curto.
function escolherProduto(indice, direcao) {
  const total = PRODUTOS.length;
  const novo = modulo(indice, total);
  if (novo === estado.produto) return;
  let passo = direcao ?? modulo(novo - estado.produto, total);
  if (direcao === undefined && passo > total / 2) passo -= total;
  estado.produto = novo;
  desenharPalco();
  cena?.girarCarrossel(passo);
  cena?.explodirSabor();
}

function escolherSabor(indice) {
  estado.sabores[estado.produto] = indice;
  const s = saborAtual();
  document.documentElement.style.setProperty('--sabor', s.cor);
  $$('[data-sabor]').forEach((b, i) => b.setAttribute('aria-pressed', i === indice));
  cena?.explodirSabor();
}

function ligarPalco() {
  $('[data-abas]').addEventListener('click', e => {
    const b = e.target.closest('[data-ir]');
    if (!b) return;
    escolherProduto(+b.dataset.ir);
    $(`[data-ir="${estado.produto}"]`).focus({ preventScroll: true });
  });
  $('[data-sabores]').addEventListener('click', e => {
    const b = e.target.closest('[data-sabor]');
    if (b) escolherSabor(+b.dataset.sabor);
  });
  $('[data-anterior]').onclick = () => escolherProduto(estado.produto - 1, -1);
  $('[data-proximo]').onclick = () => escolherProduto(estado.produto + 1, 1);
  $('[data-comprar]').onclick = () => adicionar(produtoAtual().id, saborAtual().id);

  // Escurece o topo quando a página sai do início
  addEventListener('scroll', () => $('.topo').classList.toggle('rolou', scrollY > innerHeight * .7), { passive: true });

  // ARRASTAR: puxa um pote e traz o outro
  const area = $('[data-arraste]');
  let inicio = null;
  area.addEventListener('pointerdown', e => {
    inicio = { x: e.clientX, y: e.clientY, tempo: performance.now() };
    area.setPointerCapture(e.pointerId);
    area.classList.add('arrastando');
  });
  area.addEventListener('pointermove', e => {
    if (inicio) cena?.arrastar((e.clientX - inicio.x) / (innerWidth * (CELULAR ? .7 : .35)));
  });
  const soltar = e => {
    if (!inicio) return;
    const dx = e.clientX - inicio.x, dy = e.clientY - inicio.y;
    const rapido = Math.abs(dx) / (performance.now() - inicio.tempo) > .5;
    inicio = null;
    area.classList.remove('arrastando');
    cena?.arrastar(0);
    if (e.type === 'pointercancel') return;
    if (Math.abs(dx) > innerWidth * .14 || (rapido && Math.abs(dx) > 30)) {
      escolherProduto(estado.produto - Math.sign(dx), -Math.sign(dx));
    } else if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
      cena?.explodirSabor();       // um toque no pote repete a animação do sabor
    }
  };
  area.addEventListener('pointerup', soltar);
  area.addEventListener('pointercancel', soltar);

  addEventListener('keydown', e => {
    if (scrollY > innerHeight * .5 || $('[data-sacola]').open || /INPUT|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') $('[data-proximo]').click();
    if (e.key === 'ArrowLeft') $('[data-anterior]').click();
  });
}


/* ==========================================================================
   5. CARDS QUE SE MONTAM COM FRAGMENTOS
   Qualquer elemento com o atributo data-montar ganha a animação.
   ========================================================================== */
// Cada linha é um pedaço do card, com os cantos em % (largura altura)
const PEDACOS = [
  [[0, 0], [45, 0], [38, 30], [0, 55]],
  [[45, 0], [100, 0], [100, 38], [68, 48], [38, 30]],
  [[100, 38], [100, 100], [60, 100], [68, 48]],
  [[60, 100], [0, 100], [34, 72]],
  [[0, 100], [0, 55], [34, 72]],
  [[0, 55], [38, 30], [68, 48], [34, 72]],
  [[68, 48], [60, 100], [34, 72]]
];

function desenharCards() {
  $('[data-lista-produtos]').innerHTML = PRODUTOS.map((p, i) => `
    <article class="card produto" data-montar>
      <div class="card__conteudo">
        <img class="produto__foto" data-foto="${i}" alt="Pote de ${p.nome}" hidden>
        <div>
          <h3>${p.nome}</h3>
          <p>${p.quando}</p>
          <p class="produto__preco">${dinheiro(p.preco)}</p>
          <div class="produto__acoes">
            <button class="botao" type="button" data-card-comprar="${i}">Pôr na sacola</button>
            <button class="texto-btn" type="button" data-card-ver="${i}">Escolher sabor</button>
          </div>
        </div>
      </div>
    </article>`).join('');

  $('[data-lista-produtos]').addEventListener('click', e => {
    const comprar = e.target.closest('[data-card-comprar]');
    const ver = e.target.closest('[data-card-ver]');
    if (comprar) {
      const i = +comprar.dataset.cardComprar;
      adicionar(PRODUTOS[i].id, PRODUTOS[i].sabores[estado.sabores[i]].id);
    }
    if (ver) {
      escolherProduto(+ver.dataset.cardVer);
      scrollTo({ top: 0 });
    }
  });
}

function animarCards() {
  if (MENOS_MOVIMENTO || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  $$('[data-montar]').forEach(card => {
    card.classList.add('montando');
    const partes = PEDACOS.map((pontos, i) => {
      const el = document.createElement('div');
      el.className = 'fragmento' + (i === 1 ? ' vermelho' : i === 4 ? ' dourado' : '');
      el.style.clipPath = `polygon(${pontos.map(p => `${p[0]}% ${p[1]}%`).join(',')})`;
      const cx = pontos.reduce((s, p) => s + p[0], 0) / pontos.length;
      const cy = pontos.reduce((s, p) => s + p[1], 0) / pontos.length;
      el.style.transformOrigin = `${cx}% ${cy}%`;
      return { el, cx, cy };
    });
    card.prepend(...partes.map(p => p.el));

    const linha = gsap.timeline({
      // start/end: em que ponto da tela a montagem começa e termina
      scrollTrigger: { trigger: card, start: 'top 96%', end: 'top 60%', scrub: .7 }
    });
    partes.forEach(({ el, cx, cy }, i) => {
      linha.from(el, {
        x: (cx - 50) * sorteio(5, 9), y: (cy - 50) * sorteio(3, 6) + 160,
        rotation: sorteio(-110, 110), rotationX: sorteio(-160, 160), rotationY: sorteio(-160, 160),
        scale: sorteio(.3, .7), transformPerspective: 900, duration: .7, ease: 'power2.out'
      }, i * .035);
    });
    // Os pedaços coloridos esfriam e viram o fundo escuro do card
    linha.to(card, { backgroundColor: '#131416', duration: .05 }, .88);
    linha.to(partes.map(p => p.el), { opacity: 0, duration: .25 }, .92);
    linha.from($('.card__conteudo', card), { opacity: 0, y: 26, duration: .35 }, .68);
  });
}


/* ==========================================================================
   6. SACOLA E COMPRA
   Etapas: sacola -> dados -> entrega -> revisão -> pronto
   Nesta versão o pedido vai para o WhatsApp da loja. Nenhum pagamento é
   cobrado no site: para isso é preciso ligar um serviço como Mercado Pago.
   ========================================================================== */
const guardar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegador sem armazenamento */ } };
const recuperar = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };

// Descarta itens salvos que não existem mais na lista PRODUTOS
let itens = recuperar('carga-sacola', []).filter(i => PRODUTOS.find(p => p.id === i.produto)?.sabores.some(s => s.id === i.sabor));
let etapa = 'sacola';
const pedido = { nome: '', telefone: '', modo: 'entrega', cep: '', rua: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '', pagamento: 'Pix', codigo: '' };

const TITULOS = { sacola: 'Sacola', dados: 'Seus dados', entrega: 'Entrega', revisao: 'Confira o pedido', pronto: 'Falta só enviar' };
const ORDEM = ['sacola', 'dados', 'entrega', 'revisao', 'pronto'];

const acharItem = i => {
  const p = PRODUTOS.find(x => x.id === i.produto);
  return { p, s: p.sabores.find(x => x.id === i.sabor) };
};
const subtotal = () => itens.reduce((t, i) => t + acharItem(i).p.preco * i.qtd, 0);

function calcularFrete(uf, valorCompra) {
  const faixa = CONFIG.frete.faixas.find(f => f.estados.includes(uf)) ?? CONFIG.frete.outros;
  return { valor: valorCompra >= CONFIG.frete.gratisAcimaDe ? 0 : faixa.valor, prazo: faixa.prazo };
}
const fretePedido = () => pedido.modo === 'retirada' ? { valor: 0, prazo: 'a combinar com a loja' } : calcularFrete(pedido.uf, subtotal());

function atualizarSacola() {
  guardar('carga-sacola', itens);
  $('[data-qtd-sacola]').textContent = itens.reduce((t, i) => t + i.qtd, 0);
}

function adicionar(produto, sabor) {
  const existente = itens.find(i => i.produto === produto && i.sabor === sabor);
  existente ? existente.qtd++ : itens.push({ produto, sabor, qtd: 1 });
  atualizarSacola();
  const { p, s } = acharItem({ produto, sabor });
  avisar(`${p.nome} ${s.nome} está na sacola.`);
}

// Consulta o endereço pelo CEP (serviço público e gratuito ViaCEP)
async function buscarCep(cep) {
  const numeros = cep.replace(/\D/g, '');
  if (numeros.length !== 8) throw new Error('O CEP precisa ter 8 números.');
  let dados;
  try {
    const r = await fetch(`https://viacep.com.br/ws/${numeros}/json/`);
    if (!r.ok) throw 0;
    dados = await r.json();
  } catch {
    throw new Error('Não deu para consultar o CEP agora. Tente de novo em instantes.');
  }
  if (dados.erro) throw new Error('CEP não encontrado. Confira os números.');
  return dados;
}

const mascaraCep = v => v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2');
const mascaraTelefone = v => {
  const n = v.replace(/\D/g, '').slice(0, 11);
  if (n.length < 3) return n;
  const corte = n.length > 10 ? 7 : 6;
  return `(${n.slice(0, 2)}) ${n.slice(2, corte)}${n.length > corte ? '-' + n.slice(corte) : ''}`;
};

const campo = (nome, rotulo, extra = '') =>
  `<label class="campo"><span>${rotulo}</span><input name="${nome}" value="${seguro(pedido[nome])}" ${extra}></label>`;
const opcao = (nome, valor, titulo, texto) =>
  `<label class="opcao"><input type="radio" name="${nome}" value="${valor}" ${pedido[nome] === valor ? 'checked' : ''}><span>${titulo}<small>${texto}</small></span></label>`;
const acoes = (voltar, texto) =>
  `<p class="erro" data-erro role="alert"></p><div class="acoes"><button class="botao botao--discreto" type="button" data-etapa-ir="${voltar}">Voltar</button><button class="botao botao--cheio" type="submit">${texto}</button></div>`;

const enderecoTexto = () => pedido.modo === 'retirada'
  ? `Retirada na loja: ${CONFIG.loja.endereco}`
  : `${pedido.rua}, ${pedido.numero}${pedido.complemento ? ', ' + pedido.complemento : ''}, ${pedido.bairro}, ${pedido.cidade}/${pedido.uf}, CEP ${pedido.cep}`;

const resumoHtml = () => {
  const f = fretePedido();
  return `<dl class="resumo">
    <div><dt>Produtos</dt><dd>${dinheiro(subtotal())}</dd></div>
    <div><dt>${pedido.modo === 'retirada' ? 'Retirada' : 'Frete'}</dt><dd>${f.valor ? dinheiro(f.valor) : 'Grátis'}</dd></div>
    <div><dt>Prazo</dt><dd>${f.prazo}</dd></div>
    <div class="total"><dt>Total</dt><dd>${dinheiro(subtotal() + f.valor)}</dd></div></dl>`;
};

const TELAS = {
  sacola() {
    if (!itens.length) return `<p>Sua sacola está vazia.</p><button class="botao" type="button" data-fechar-sacola>Escolher produtos</button>`;
    const falta = CONFIG.frete.gratisAcimaDe - subtotal();
    return itens.map((i, n) => {
      const { p, s } = acharItem(i);
      const foto = cena?.foto(PRODUTOS.indexOf(p), p.sabores.indexOf(s));
      return `<div class="item">
        ${foto ? `<img src="${foto}" alt="">` : '<span></span>'}
        <div><strong>${p.nome}</strong><small>${s.nome}, ${p.peso}</small>
          <div class="quantidade">
            <button type="button" data-menos="${n}" aria-label="Tirar um ${p.nome}">&minus;</button><span>${i.qtd}</span>
            <button type="button" data-mais="${n}" aria-label="Pôr mais um ${p.nome}">+</button>
          </div></div>
        <span class="item__preco">${dinheiro(p.preco * i.qtd)}</span></div>`;
    }).join('') + `
      <p>${falta > 0 ? `Faltam ${dinheiro(falta)} para o frete grátis.` : 'Seu pedido tem frete grátis.'}</p>
      <dl class="resumo"><div class="total"><dt>Subtotal</dt><dd>${dinheiro(subtotal())}</dd></div></dl>
      <div class="acoes"><button class="botao botao--cheio" type="button" data-etapa-ir="dados">Continuar</button></div>`;
  },

  dados: () => `<form class="sacola__form" data-form="dados">
    ${campo('nome', 'Nome completo', 'required minlength="3" autocomplete="name"')}
    ${campo('telefone', 'WhatsApp com DDD', 'required inputmode="tel" autocomplete="tel-national" placeholder="(00) 00000-0000" minlength="14"')}
    ${acoes('sacola', 'Continuar')}</form>`,

  entrega: () => `<form class="sacola__form" data-form="entrega">
    <fieldset class="opcoes"><legend>Como você quer receber?</legend>
      ${opcao('modo', 'entrega', 'Receber em casa', 'Frete calculado pelo CEP')}
      ${opcao('modo', 'retirada', 'Retirar na loja', seguro(CONFIG.loja.endereco))}
    </fieldset>
    ${pedido.modo === 'retirada' ? '' : `
      <label class="campo"><span>CEP</span><input name="cep" value="${seguro(pedido.cep)}" required inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" maxlength="9"><small data-cep-status role="status"></small></label>
      ${campo('rua', 'Rua', 'required autocomplete="address-line1"')}
      <div class="campos-2">${campo('numero', 'Número', 'required')}${campo('complemento', 'Complemento', 'placeholder="Opcional"')}</div>
      ${campo('bairro', 'Bairro', 'required')}
      <div class="campos-2">${campo('cidade', 'Cidade', 'required')}${campo('uf', 'Estado', 'required maxlength="2" pattern="[A-Za-z]{2}" placeholder="UF"')}</div>`}
    ${acoes('dados', 'Revisar pedido')}</form>`,

  revisao: () => `<form class="sacola__form" data-form="revisao">
    <div>${itens.map(i => { const { p, s } = acharItem(i); return `<p>${i.qtd} × ${p.nome} ${s.nome}</p>`; }).join('')}</div>
    <p>${seguro(pedido.nome)}, ${seguro(pedido.telefone)}<br>${seguro(enderecoTexto())}</p>
    <iframe class="mapa" title="Mapa do endereço" src="${seguro(linkMapa(pedido.modo === 'retirada' ? CONFIG.loja.endereco : `${pedido.rua}, ${pedido.bairro}, ${pedido.cidade}, ${pedido.uf}`))}"></iframe>
    <fieldset class="opcoes"><legend>Como você quer pagar?</legend>
      ${opcao('pagamento', 'Pix', 'Pix', 'A loja envia a chave na conversa')}
      ${opcao('pagamento', 'Cartão', 'Cartão', 'A loja envia um link de pagamento')}
      ${pedido.modo === 'retirada' ? opcao('pagamento', 'Na retirada', 'Na retirada', 'Pague no balcão') : ''}
    </fieldset>
    ${resumoHtml()}
    ${acoes('entrega', 'Confirmar pedido')}</form>`,

  pronto: () => `
    <p>Pedido <strong>${pedido.codigo}</strong> montado. Envie pelo WhatsApp para a loja confirmar o estoque e mandar a cobrança.</p>
    <p>${seguro(enderecoTexto())}</p>
    ${resumoHtml()}
    <div class="acoes"><button class="botao botao--discreto" type="button" data-novo-pedido>Limpar sacola</button><button class="botao botao--cheio" type="button" data-enviar>Enviar no WhatsApp</button></div>`
};

function mostrarEtapa(nome, focar = true) {
  etapa = nome;
  $('[data-sacola-titulo]').textContent = TITULOS[nome];
  $('[data-progresso]').style.setProperty('--p', ORDEM.indexOf(nome) / (ORDEM.length - 1));
  $('[data-sacola-corpo]').innerHTML = TELAS[nome]();
  $('[data-sacola-corpo]').scrollTop = 0;
  if (focar) $('[data-sacola-titulo]').focus();
}

const mensagemPedido = () => {
  const f = fretePedido();
  return [
    `Olá! Quero fazer o pedido ${pedido.codigo}.`, '',
    ...itens.map(i => { const { p, s } = acharItem(i); return `${i.qtd}x ${p.nome} ${s.nome} (${p.peso}): ${dinheiro(p.preco * i.qtd)}`; }), '',
    `Frete: ${f.valor ? dinheiro(f.valor) : 'grátis'}`,
    `Total: ${dinheiro(subtotal() + f.valor)}`,
    `Pagamento: ${pedido.pagamento}`, '',
    `Nome: ${pedido.nome}`, `Telefone: ${pedido.telefone}`, enderecoTexto()
  ].join('\n');
};

function ligarSacola() {
  const janela = $('[data-sacola]');
  $('[data-abrir-sacola]').onclick = () => { mostrarEtapa(etapa === 'pronto' && itens.length ? 'pronto' : 'sacola', false); janela.showModal(); };

  janela.addEventListener('click', e => {
    if (e.target === janela || e.target.closest('[data-fechar-sacola]')) return janela.close();
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.etapaIr) mostrarEtapa(b.dataset.etapaIr);
    if (b.dataset.mais || b.dataset.menos) {
      const n = +(b.dataset.mais ?? b.dataset.menos);
      itens[n].qtd += b.dataset.mais ? 1 : -1;
      if (!itens[n].qtd) itens.splice(n, 1);
      atualizarSacola();
      const seletor = b.dataset.mais ? `[data-mais="${n}"]` : `[data-menos="${n}"]`;
      mostrarEtapa('sacola', false);
      ($(seletor, janela) ?? $('[data-sacola-titulo]')).focus();
    }
    if ('enviar' in b.dataset && !abrirWhatsapp(mensagemPedido())) janela.close();
    if ('novoPedido' in b.dataset) { itens = []; atualizarSacola(); mostrarEtapa('sacola'); }
  });

  // Guarda o que o cliente digita e aplica as máscaras
  janela.addEventListener('input', async e => {
    const { name } = e.target;
    if (!(name in pedido)) return;
    if (name === 'cep') e.target.value = mascaraCep(e.target.value);
    if (name === 'telefone') e.target.value = mascaraTelefone(e.target.value);
    if (name === 'uf') e.target.value = e.target.value.toUpperCase();
    pedido[name] = e.target.value;
    if (name === 'modo') {
      if (pedido.modo === 'entrega' && pedido.pagamento === 'Na retirada') pedido.pagamento = 'Pix';
      mostrarEtapa('entrega', false);
      $(`[name="modo"][value="${pedido.modo}"]`, janela).focus();
    }
    if (name === 'cep' && pedido.cep.length === 9) {
      const status = $('[data-cep-status]'), procurado = pedido.cep;
      status.textContent = 'Buscando endereço...';
      try {
        const d = await buscarCep(procurado);
        if (procurado !== pedido.cep) return;      // o cliente já digitou outro CEP
        Object.assign(pedido, { rua: d.logradouro, bairro: d.bairro, cidade: d.localidade, uf: d.uf });
        ['rua', 'bairro', 'cidade', 'uf'].forEach(c => { const el = $(`[name="${c}"]`, janela); if (el) el.value = pedido[c]; });
        const f = calcularFrete(d.uf, subtotal());
        status.textContent = `Frete ${f.valor ? dinheiro(f.valor) : 'grátis'}, ${f.prazo}.`;
        $('[name="numero"]', janela)?.focus();
      } catch (erro) {
        status.textContent = `${erro.message} Você também pode preencher o endereço à mão.`;
      }
    }
  });

  janela.addEventListener('submit', e => {
    e.preventDefault();
    const tipo = e.target.dataset.form;
    if (tipo === 'dados') mostrarEtapa('entrega');
    if (tipo === 'entrega') mostrarEtapa('revisao');
    if (tipo === 'revisao') {
      pedido.codigo = 'C' + Date.now().toString(36).slice(-6).toUpperCase();
      mostrarEtapa('pronto');
    }
  });
}

function ligarEntrega() {
  $('[data-endereco-loja]').textContent = CONFIG.loja.endereco;
  $('[data-horario-loja]').textContent = CONFIG.loja.horario;
  $('[data-mapa-loja]').src = linkMapa(CONFIG.loja.endereco);
  $('[data-rota-loja]').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.loja.endereco)}`;
  $('[data-whatsapp]').onclick = e => { e.preventDefault(); abrirWhatsapp('Olá! Quero ajuda para escolher um suplemento.'); };

  const form = $('[data-form-frete]'), resposta = $('[data-resposta-frete]');
  form.cep.oninput = () => { form.cep.value = mascaraCep(form.cep.value); };
  form.onsubmit = async e => {
    e.preventDefault();
    resposta.textContent = 'Consultando...';
    try {
      const d = await buscarCep(form.cep.value);
      const f = calcularFrete(d.uf, 0);
      resposta.textContent = `${d.localidade}/${d.uf}: ${dinheiro(f.valor)}, ${f.prazo}. Grátis em compras a partir de ${dinheiro(CONFIG.frete.gratisAcimaDe)}.`;
    } catch (erro) { resposta.textContent = erro.message; }
  };
}


/* ==========================================================================
   7. CENA 3D
   7.1 Preparação   7.2 Rótulo e potes   7.3 Ingredientes
   7.4 Fragmentos do fundo   7.5 Partículas do mouse
   7.6 Explosão do sabor   7.7 Posições por seção   7.8 Repetição (a cada quadro)
   ========================================================================== */
function criarCena() {
  const T = THREE;
  const E = CONFIG.efeitos;

  /* ---------- 7.1 PREPARAÇÃO ---------- */
  const renderer = new T.WebGLRenderer({ canvas: $('#cena'), alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = !CELULAR;               // sombras de um objeto no outro (só no computador)
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  let nitidez = Math.min(devicePixelRatio, CELULAR ? 1.75 : 1.8);

  const mundo = new T.Scene();
  mundo.fog = new T.Fog(0x070707, 11, 19);
  const camera = new T.PerspectiveCamera(35, 1, .1, 60);
  camera.position.z = 9;

  // Reflexos: um pequeno "estúdio" com placas de luz, que aparece refletido no metal
  mundo.environment = (() => {
    const estudio = new T.Scene();
    const placa = (cor, forca, x, y, z, l, a) => {
      const m = new T.Mesh(new T.PlaneGeometry(l, a), new T.MeshBasicMaterial({ color: new T.Color(cor).multiplyScalar(forca), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); estudio.add(m);
    };
    estudio.add(new T.Mesh(new T.SphereGeometry(20), new T.MeshBasicMaterial({ color: 0x0b0b0d, side: T.BackSide })));
    placa('#ffffff', 9, -7, 2, 3, 1.6, 9);
    placa('#ffffff', 5, 7, 3, 2, 1.2, 8);
    placa('#ffffff', 4, 0, 8, 1, 7, 3);
    placa('#ff2030', 5, 6, -2, -5, 3, 6);
    placa('#ffc65a', 4, -6, -3, -5, 3, 5);
    placa('#ffffff', .9, 0, 0, 9, 6, 6);
    const gerador = new T.PMREMGenerator(renderer);
    const mapa = gerador.fromScene(estudio, .03).texture;
    gerador.dispose();
    return mapa;
  })();

  const luzPrincipal = new T.DirectionalLight(0xffffff, 1.6);
  luzPrincipal.position.set(-3, 5, 6);
  luzPrincipal.castShadow = true;
  luzPrincipal.shadow.mapSize.set(2048, 2048); luzPrincipal.shadow.normalBias = .025; luzPrincipal.shadow.bias = -.0004; luzPrincipal.shadow.radius = 5;
  Object.assign(luzPrincipal.shadow.camera, { left: -5, right: 5, top: 4, bottom: -4, near: 1, far: 16 });
  mundo.add(luzPrincipal);
  const luzMouse = new T.PointLight(0xffd9a0, E.luzDoMouse, 0, 2);        // ilumina os potes
  const luzMouseFundo = new T.PointLight(0xff3a2a, E.luzDoMouse * 2.4, 0, 2); // ilumina o fundo
  mundo.add(luzMouse, luzMouseFundo);

  // Cria uma imagem desenhada por código, para não depender de arquivos externos
  const textura = (l, a, desenhar) => {
    const c = document.createElement('canvas'); c.width = l; c.height = a;
    desenhar(c.getContext('2d'), l, a);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  /* ---------- 7.1B RELEVO E TEXTURAS ----------
     Poros, riscos e grãos são calculados aqui uma vez e reaproveitados por todos os objetos. */
  const DET = CELULAR ? .55 : 1;                      // quantidade de detalhe das malhas
  const acaso = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 91138233); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  // Variação suave entre 0 e 1: a base de tudo que precisa parecer natural
  function ruido(x, y = 0, z = 0, nx = 0, ny = 0) {   // nx e ny fazem o desenho se repetir sem emenda
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), s = t => t * t * (3 - 2 * t), a = s(x - X), b = s(y - Y), c = s(z - Z);
    const p = (i, j, k) => acaso(nx ? modulo(X + i, nx) : X + i, ny ? modulo(Y + j, ny) : Y + j, Z + k);
    const plano = k => misturar(misturar(p(0, 0, k), p(1, 0, k), a), misturar(p(0, 1, k), p(1, 1, k), a), b);
    return c ? misturar(plano(0), plano(1), c) : plano(0);
  }
  const nuvens = (x, y, z = 0) => ruido(x, y, z) * .55 + ruido(x * 2.1, y * 2.1, z * 2.1) * .3 + ruido(x * 4.3, y * 4.3, z * 4.3) * .15;

  const comoDado = t => { t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  // Transforma uma tabela de alturas em mapa de relevo
  function mapaRelevo(l, a, alt, forca) {
    return comoDado(textura(l, a, c => {
      const d = c.createImageData(l, a), h = (x, y) => alt[modulo(y, a) * l + modulo(x, l)];
      for (let y = 0; y < a; y++) for (let x = 0; x < l; x++) {
        const nx = (h(x - 1, y) - h(x + 1, y)) * forca, ny = (h(x, y + 1) - h(x, y - 1)) * forca, k = 127 / Math.hypot(nx, ny, 1), i = (y * l + x) * 4;
        d.data[i] = 128 + nx * k; d.data[i + 1] = 128 + ny * k; d.data[i + 2] = 128 + k; d.data[i + 3] = 255;
      }
      c.putImageData(d, 0, 0);
    }));
  }
  // Relevo a partir de uma imagem: o que é claro fica alto, o que é escuro fica fundo
  function normalDe(img, forca) {
    const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data, alt = new Float32Array(img.width * img.height);
    for (let i = 0; i < alt.length; i++) alt[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
    return mapaRelevo(img.width, img.height, alt, forca * 4);
  }
  const relevoDe = (f, forca, rep) => {
    const n = 256, alt = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) alt[y * n + x] = f(x / n, y / n);
    const t = mapaRelevo(n, n, alt, forca); t.repeat.set(...rep); return t;
  };
  const rep = (u, v, n, m, s) => ruido(u * n, v * m, s, n, m);
  const TEX = {
    fino: relevoDe((u, v) => rep(u, v, 24, 24, 1) * .6 + rep(u, v, 64, 64, 2) * .4, 2.2, [3, 3]),
    riscos: relevoDe((u, v) => rep(u, v, 40, 3, 3) * .7 + rep(u, v, 90, 7, 4) * .3, 2.5, [1, 1]),
    poroso: relevoDe((u, v) => rep(u, v, 40, 40, 5) * .5 + rep(u, v, 90, 90, 6) * .3 - .8 * suave(.68, .85, rep(u, v, 30, 30, 7)), 3.2, [3, 2]),
    casca: relevoDe((u, v) => {                       // covinhas da casca das frutas
      const n = 22, x = u * n, y = v * n; let d = 9;
      for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = Math.floor(x) + i, Y = Math.floor(y) + j, a = modulo(X, n), b = modulo(Y, n); d = Math.min(d, Math.hypot(X + acaso(a, b, 1) - x, Y + acaso(a, b, 2) - y)); }
      return suave(0, .55, d);
    }, 2.4, [3, 2]),
    grao: relevoDe((u, v) => rep(u, v, 60, 60, 8) * .5 + rep(u, v, 120, 120, 9) * .5, 4, [7, 4]),
    manchas: (() => { const t = comoDado(textura(256, 256, c => { const d = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const u = (i % 256) / 256, v = Math.floor(i / 256) / 256, k = 150 + 105 * (rep(u, v, 6, 6, 1) * .6 + rep(u, v, 22, 22, 2) * .4); d.data.set([k, k, k, 255], i * 4); } c.putImageData(d, 0, 0); })); return t; })()
  };

  const fisico = o => new T.MeshPhysicalMaterial({ roughness: .35, clearcoat: .6, clearcoatRoughness: .2, ...o });
  const malha = (geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const juntar = (...malhas) => { const g = new T.Group(); g.add(...malhas); return g; };

  // Repete a mesma malha várias vezes em um só desenho (sementes, folhas, uvas)
  function repetir(geo, mat, lista, cores) {
    const m = new T.InstancedMesh(geo, mat, lista.length), o = new T.Object3D();
    lista.forEach(([p, r = [0, 0, 0], s = [1, 1, 1]], i) => {
      o.position.set(...p); r.isQuaternion ? o.quaternion.copy(r) : o.rotation.set(...r); o.scale.set(...s); o.updateMatrix();
      m.setMatrixAt(i, o.matrix); if (cores) m.setColorAt(i, new T.Color(cores[i % cores.length]));
    });
    m.frustumCulled = false;
    return m;
  }

  // Cria uma superfície a partir de uma função: (u, v) de 0 a 1 -> [x, y, z, brilho da cor]
  function superficie(nu, nv, f, fechada = false) {
    nu = Math.max(4, Math.round(nu * DET)); nv = Math.max(3, Math.round(nv * DET));
    const pos = [], uv = [], cor = [], idx = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const [x, y, z, c = 1] = f(i / nu, j / nv, i, j, nu, nv);
      pos.push(x, y, z); uv.push(i / nu, j / nv); Array.isArray(c) ? cor.push(...c) : cor.push(c, c, c);
      if (i < nu && j < nv) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(cor, 3));
    g.setIndex(idx); g.computeVertexNormals();
    if (fechada) {                                    // esconde a emenda onde a volta se fecha
      const n = g.attributes.normal, a = new T.Vector3(), b = new T.Vector3();
      for (let j = 0; j <= nv; j++) { const p = j * (nu + 1), q = p + nu; a.fromBufferAttribute(n, p).add(b.fromBufferAttribute(n, q)).normalize(); n.setXYZ(p, a.x, a.y, a.z); n.setXYZ(q, a.x, a.y, a.z); }
    }
    return g;
  }
  // Tubo que segue uma lista de pontos (cabos, favas de baunilha)
  function tubo(pontos, raio, lados = 12, passos = 40) {
    const c = new T.CatmullRomCurve3(pontos.map(p => new T.Vector3(...p))), n = Math.max(3, Math.round(passos * DET)), e = c.computeFrenetFrames(n);
    return superficie(lados, passos, (u, v, i, j) => {
      const a = u * Math.PI * 2, r = raio(v, a), p = c.getPointAt(v), N = e.normals[j], B = e.binormals[j];
      return [p.x + (N.x * Math.cos(a) + B.x * Math.sin(a)) * r, p.y + (N.y * Math.cos(a) + B.y * Math.sin(a)) * r, p.z + (N.z * Math.cos(a) + B.z * Math.sin(a)) * r];
    }, true);
  }

  /* ---------- 7.2 RÓTULO E POTES ---------- */
  function desenharRotulo(ctx, L, A, p, s) {
    const c = p.pote;
    ctx.fillStyle = c.corpo; ctx.fillRect(0, 0, L, A);
    const caber = (texto, estilo, tamanho, largura) => {      // diminui a letra até caber
      ctx.font = `${estilo} ${tamanho}px Saira`;
      const l = ctx.measureText(texto).width;
      if (l > largura) ctx.font = `${estilo} ${tamanho * largura / l}px Saira`;
    };
    // A arte é repetida na frente e atrás do pote
    [L * .5, L * 1, 0].forEach(x => {
      const larg = L * .27;
      ctx.save(); ctx.translate(x, 0);
      // faixa diagonal na cor do sabor
      ctx.fillStyle = s.cor;
      ctx.beginPath(); ctx.moveTo(-L * .25, A * .78); ctx.lineTo(L * .25, A * .62); ctx.lineTo(L * .25, A); ctx.lineTo(-L * .25, A); ctx.fill();
      ctx.fillStyle = c.destaque;
      ctx.beginPath(); ctx.moveTo(-L * .25, A * .765); ctx.lineTo(L * .25, A * .605); ctx.lineTo(L * .25, A * .625); ctx.lineTo(-L * .25, A * .785); ctx.fill();

      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = c.destaque;
      caber(CONFIG.marca, 'italic 900', A * .12, larg * .55);
      ctx.fillText(CONFIG.marca, 0, A * .19);
      ctx.fillStyle = c.texto;
      caber(p.palavra.toUpperCase(), 'italic 900 extra-condensed', A * .46, larg);
      ctx.fillText(p.palavra.toUpperCase(), 0, A * .57);
      // o texto do sabor fica claro ou escuro conforme a cor da faixa
      const cor = new T.Color(s.cor).convertLinearToSRGB();
      ctx.fillStyle = cor.r * .3 + cor.g * .59 + cor.b * .11 > .55 ? '#0b0b0c' : '#fff';
      caber(s.nome, '800 condensed', A * .13, larg * .8);
      ctx.fillText(s.nome, 0, A * .87);
      ctx.font = `600 ${A * .055}px Saira`;
      ctx.fillText(p.peso, 0, A * .95);
      ctx.restore();
    });
  }

  const v2 = lista => lista.map(p => new T.Vector2(p[0], p[1]));

  const potes = PRODUTOS.map((p, indice) => {
    const { raio: r, altura: h } = p.pote;
    const grupo = new T.Group();          // posição na tela
    const giro = new T.Group();           // rotação própria (saltos e giros)
    grupo.add(giro);

    // Corpo: um perfil desenhado de baixo para cima que gira 360 graus
    const corpo = new T.Group();
    const casca = new T.Mesh(
      new T.LatheGeometry(v2([[0, 0], [r * .9, 0], [r * .96, .015], [r * .99, .05], [r, .1], [r, h - .2], [r * .985, h - .14], [r * .93, h - .07], [r * .9, h - .04], [r * .9, h], [r * .86, h], [r * .86, .1]]), 80),
      new T.MeshPhysicalMaterial({ color: p.pote.corpo, roughness: .34, metalness: .1, clearcoat: .6, clearcoatRoughness: .22, side: T.DoubleSide, normalMap: TEX.fino, normalScale: new T.Vector2(.07, .07) })
    );
    casca.position.y = -h / 2;
    const alturaRotulo = h - .42;
    const larguraTex = CELULAR ? 2048 : 4096;
    const alturaTex = Math.round(larguraTex * alturaRotulo / (2 * Math.PI * r));
    const tex = textura(larguraTex, alturaTex, (c, l, a) => desenharRotulo(c, l, a, p, p.sabores[0]));
    const rotulo = new T.Mesh(
      new T.CylinderGeometry(r * 1.004, r * 1.004, alturaRotulo, 80, 1, true),
      new T.MeshPhysicalMaterial({ map: tex, roughness: .42, metalness: .12, roughnessMap: TEX.manchas, clearcoat: .55, clearcoatRoughness: .2, normalMap: TEX.fino, normalScale: new T.Vector2(.045, .045) })
    );
    rotulo.rotation.y = Math.PI;          // deixa o meio da arte virado para a câmera
    rotulo.position.y = -.05;
    corpo.add(casca, rotulo);

    const at = .34;                       // altura da tampa
    const tampa = new T.Group();
    const materialTampa = new T.MeshPhysicalMaterial({ color: p.pote.tampa, roughness: .36, metalness: .08, clearcoat: .45, clearcoatRoughness: .25, normalMap: TEX.fino, normalScale: new T.Vector2(.06, .06) });
    // Frisos de verdade na lateral: cada um é modelado, não é só desenho
    const FRISOS = 72;
    const lateral = new T.Mesh(superficie(FRISOS * 8, 10, (u, v) => {
      const a = -u * Math.PI * 2, meio = suave(0, .12, v) * suave(1, .86, v), R = r * (.985 + .02 * meio * Math.pow(.5 + .5 * Math.sin(u * Math.PI * 2 * FRISOS), .6));
      return [Math.cos(a) * R, v * (at - .06), Math.sin(a) * R];
    }, true), materialTampa);
    const topo = new T.Mesh(new T.LatheGeometry(v2([[r * .985, at - .06], [r * .97, at - .02], [r * .93, at], [r * .82, at], [r * .8, at - .006], [r * .785, at - .022], [r * .76, at - .026], [r * .3, at - .026], [r * .285, at - .02], [r * .27, at - .026], [0, at - .026]]), 96), materialTampa);
    topo.material.side = T.DoubleSide; materialTampa.color.multiplyScalar(.72);   // evita que a tampa estoure perto da luz
    tampa.add(lateral, topo);

    // Pó: aparece quando a tampa abre e na seção "Por dentro"
    const hp = h * .56;
    const materialPo = new T.MeshPhysicalMaterial({ color: p.sabores[0].po, roughness: 1, sheen: .35, sheenRoughness: .9, sheenColor: '#ffffff', vertexColors: true, normalMap: TEX.grao, normalScale: new T.Vector2(.55, .55) });
    const po = new T.Mesh(superficie(150, 110, (u, v) => {   // monte irregular, com torrões e uma covinha do medidor
      const a = -u * Math.PI * 2, topo = suave(.45, .5, v), k = limitar((v - .47) / .53), q = v < .47 ? 1 : 1 - k, x = Math.cos(a), z = Math.sin(a);
      const n = nuvens(x * q * 3 + 7, z * q * 3 + 7, v * 3), g = nuvens(x * q * 11 + 3, z * q * 11 + 3, v * 9);
      const cova = Math.exp(-((x * q - .3) ** 2 + (z * q - .35) ** 2) / .06);
      const R = r * .82 * q * (1 + (1 - topo) * .03 * (n - .5));
      const y = Math.min(v / .47, 1) * (hp - .08) + topo * (.2 * suave(1, 0, q) + .14 * (n - .5) + .05 * (g - .5) - .1 * cova) - .05 * suave(.9, 1, q) * topo;
      return [x * R, y, z * R, .72 + .42 * g - .12 * cova];
    }, true), materialPo);

    // Medidor (scoop)
    const medidor = new T.Group();
    const matMedidor = new T.MeshPhysicalMaterial({ color: '#e9eaec', roughness: .3, clearcoat: .4, side: T.DoubleSide });
    const copo = new T.Mesh(new T.LatheGeometry(v2([[0, 0], [.17, 0], [.2, .03], [.23, .32], [.25, .33]]), 40), matMedidor);
    const contorno = new T.Shape(); contorno.absarc(.56, 0, .075, -Math.PI / 2, Math.PI / 2); contorno.lineTo(0, .045); contorno.lineTo(0, -.045);
    const furo = new T.Path(); furo.absarc(.56, 0, .03, 0, Math.PI * 2, true); contorno.holes.push(furo);
    const cabo = new T.Mesh(new T.ExtrudeGeometry(contorno, { depth: .018, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 4, curveSegments: 20 }), matMedidor);
    cabo.rotation.x = Math.PI / 2; cabo.position.set(.235, .325, 0);
    // Dose de pó dentro do medidor
    const dose = new T.Mesh(superficie(44, 16, (u, v) => { const a = -u * Math.PI * 2, q = 1 - v, n = nuvens(Math.cos(a) * q * 4 + 9, Math.sin(a) * q * 4 + 9); return [Math.cos(a) * q * .225, .28 + .09 * suave(1, .1, q) + .05 * (n - .5), Math.sin(a) * q * .225, .72 + .42 * n]; }, true), materialPo);
    medidor.add(copo, cabo, dose); medidor.rotation.z = .25;

    giro.add(corpo, tampa, po, medidor);
    grupo.traverse(m => { m.castShadow = m.receiveShadow = true; });
    mundo.add(grupo);

    return {
      p, grupo, giro, corpo, tampa, po, medidor, tex, h, saborNoRotulo: 0,
      pulo: { y: 0, giro: 0, tampa: 0, tampaGiro: 0 },          // animado pelo GSAP
      pintar(sabor) {
        this.saborNoRotulo = sabor;
        const c = tex.image;
        desenharRotulo(c.getContext('2d'), c.width, c.height, p, p.sabores[sabor]);
        tex.needsUpdate = true;
        po.material.color.set(p.sabores[sabor].po);
      },
      // e = 0 pote fechado, e = 1 pote totalmente desmontado
      desmontar(e) {
        const k = this.pulo;
        corpo.position.y = -.55 * h * e;
        po.position.y = -h * .44 + .5 * h * e;
        medidor.position.set(-.2 * e, -h * .1 + .86 * h * e, 0);
        medidor.visible = e > .02;
        tampa.position.y = h / 2 - .1 + .68 * h * e + k.tampa;
        tampa.rotation.set(k.tampa * .75, k.tampaGiro, .16 * e + k.tampa * .3);
      }
    };
  });

  /* ---------- 7.3 INGREDIENTES ----------
     Cada ingrediente é uma lista de VARIAÇÕES (inteiro, quebrado, cortado...).
     As variações se revezam na animação, para os pedaços não saírem todos iguais.
     Para criar um novo: copie um bloco, mude o nome e use em "ingrediente" na lista PRODUTOS.
     Tudo é desenhado por código: nenhuma foto ou modelo externo é necessário. */
  // RECEITAS: cada nome vira uma lista de peças prontas
  const TAU = Math.PI * 2;
  const INGREDIENTES = {

    /* ----- CHOCOLATE: barra com gomos, borda quebrada e raspas ----- */
    chocolate() {
      const mat = fisico({ color: '#4a2212', roughness: .46, clearcoat: .3, clearcoatRoughness: .34, vertexColors: true, normalMap: TEX.fino, normalScale: new T.Vector2(.22, .22), roughnessMap: TEX.manchas });
      const matRaspa = fisico({ color: '#54290f', roughness: .5, clearcoat: .2, clearcoatRoughness: .4, vertexColors: true, side: T.DoubleSide, normalMap: TEX.riscos, normalScale: new T.Vector2(.5, .5) });
      const G = .3;                                   // tamanho de cada gomo
      const barra = (cols, lins, semente, quebra) => {
        const L = cols * G, A = lins * G;
        const limite = y => quebra ? L - G * (.24 + .3 * ruido(y * 7, semente) + .08 * ruido(y * 24, semente + 5)) : L;
        const altura = (x, y) => {                    // gomo em rampa, com o centro levemente afundado
          const gx = modulo(x, G), gy = modulo(y, G), d = Math.min(gx, G - gx, gy, G - gy);
          return .07 + .085 * suave(.004, .05, d) - .014 * suave(.066, .08, d) + .003 * ruido(x * 26, y * 26, semente);
        };
        const g = superficie(cols * 26, lins * 26, (u, v, i, j, nu, nv) => {
          const borda = i === 0 || j === 0 || i === nu || j === nv;
          const uu = limitar((i - 1) / (nu - 2)), vv = limitar((j - 1) / (nv - 2)), y = vv * A, lim = limite(y);
          const quebrado = quebra && uu * L >= lim, desce = quebrado ? limitar((uu * L - lim) / (L - lim)) : 0;
          // na parte quebrada a malha desce do topo até o fundo, toda irregular
          const farpa = desce * (1 - desce) * 4 * (nuvens(y * 16, desce * 5, semente) - .5) * .11 + desce * .03 * (ruido(y * 20, 3, semente) - .3);
          const x = quebrado ? lim + farpa : uu * L, z = borda && !quebrado ? 0 : quebrado ? altura(lim, y) * (1 - desce) + .012 * desce * (1 - desce) * 4 * (ruido(y * 40, desce * 9, semente) - .5) : altura(x, y);
          const d = Math.min(modulo(x, G), G - modulo(x, G), modulo(y, G), G - modulo(y, G));
          const c = quebrado ? 1.05 + .6 * suave(0, .15, desce) * (.6 + .8 * nuvens(y * 30, desce * 10, semente)) : .72 + .28 * suave(0, .05, d);   // sulcos escuros, parte quebrada mais clara
          return [x - L / 2, y - A / 2, z - .07, c];
        });
        const fundo = new T.Shape([new T.Vector2(-L / 2, -A / 2), ...Array.from({ length: 25 }, (_, k) => new T.Vector2(limite(k / 24 * A) - L / 2, k / 24 * A - A / 2)), new T.Vector2(-L / 2, A / 2)]);
        const costas = malha(new T.ShapeGeometry(fundo), matCostas, 0, 0, -.07);
        return juntar(malha(g, mat), costas);
      };
      const matCostas = fisico({ color: '#43200f', roughness: .55, clearcoat: .2, side: T.BackSide, normalMap: TEX.fino, normalScale: new T.Vector2(.3, .3) });
      const raspa = s => malha(superficie(170, 14, (u, v) => {    // lasca enrolada
        const a = u * TAU * 1.55, r = .06 + .075 * u + .0025 * Math.sin(u * 37 + s), w = .36 * (.55 + .45 * Math.sin(Math.PI * limitar(u * 1.05))) + .012 * ruido(u * 14, s);
        return [Math.cos(a) * r, (v - .5) * w + u * .06, Math.sin(a) * r, .85 + .5 * ruido(u * 30, v * 3, s)];
      }), matRaspa);
      return [barra(2, 2, 1.3, true), barra(3, 2, 4.1, true), raspa(1), barra(2, 1, 7.7, false), barra(1, 1, 2.2, true), raspa(4)];
    },

    /* ----- MORANGO: sementes afundadas, folhas curvas e versão cortada ao meio ----- */
    morango() {
      const perfil = new T.SplineCurve(v2([[.001, -.38], [.07, -.36], [.155, -.27], [.235, -.12], [.285, .04], [.285, .16], [.225, .25], [.12, .285], [.001, .27]]));
      const pts = perfil.getSpacedPoints(120), em = v => { const k = limitar(v) * 120, i = Math.min(119, Math.floor(k)); return [misturar(pts[i].x, pts[i + 1].x, k - i), misturar(pts[i].y, pts[i + 1].y, k - i)]; };
      const sementes = [];
      for (let l = 0; l < 11; l++) { const v = .07 + l * .068, n = Math.max(4, Math.round(em(v)[0] / .285 * 15)); for (let k = 0; k < n; k++) sementes.push([modulo((k + (l % 2) * .5) / n + (ruido(l, k) - .5) * .02, 1), v + (ruido(k, l, 3) - .5) * .014]); }
      const ponto = (u, v) => {
        const [r, y] = em(v), a = u * TAU; let cova = 0;
        for (const [su, sv] of sementes) { if (Math.abs(sv - v) > .045) continue; let du = Math.abs(su - u); du = Math.min(du, 1 - du) * TAU * r; const dv = (sv - v) * .95; cova += Math.exp(-(du * du + dv * dv * 0.6) / .00042); }
        const R = Math.max(.001, r * (1 + .035 * Math.sin(a * 3 + 1) + .02 * Math.sin(a * 5)) + .006 * Math.sin(v * 9) - .017 * Math.min(1, cova));
        const claro = suave(.8, .97, v), k = 1 - .34 * Math.min(1, cova);
        return [Math.cos(a) * R, y, -Math.sin(a) * R, [misturar(1, 1.2, claro) * k, misturar(1, 9, claro) * k, misturar(1, 6, claro) * k]];
      };
      const pele = fisico({ color: '#c30a1c', roughness: .4, clearcoat: .55, clearcoatRoughness: .22, vertexColors: true, emissive: '#5a0008', emissiveIntensity: .22, normalMap: TEX.fino, normalScale: new T.Vector2(.12, .12) });
      const matSemente = fisico({ color: '#e2b455', roughness: .42, clearcoat: .5 });
      const geoSemente = new T.SphereGeometry(.0125, 8, 6), z = new T.Vector3(0, 0, 1);
      const posSem = lista => lista.map(([u, v]) => {
        const [r, y] = em(v), [r2, y2] = em(v + .02), a = u * TAU, nr = y2 - y, ny = -(r2 - r), n = new T.Vector3(Math.cos(a) * nr, ny, -Math.sin(a) * nr).normalize();
        const p = ponto(u, v); return [[p[0] + n.x * .002, p[1] + n.y * .002, p[2] + n.z * .002], new T.Quaternion().setFromUnitVectors(z, n), [.85, 1.5, .55]];
      });
      const matFolha = fisico({ color: '#4c8a28', roughness: .55, clearcoat: .15, side: T.DoubleSide, vertexColors: true, normalMap: TEX.riscos, normalScale: new T.Vector2(.35, .35) });
      const folha = superficie(8, 14, (u, v) => { const s = u * 2 - 1, w = .062 * Math.sin(Math.PI * Math.pow(v, .62)) * (1 - v * .25); return [s * w, .035 + .075 * Math.sin(v * 2.5) - .1 * v * v + .02 * s * s, v * .25, .72 + .4 * v + .18 * (1 - Math.abs(s))]; });
      const copa = n => juntar(repetir(folha, matFolha, Array.from({ length: n }, (_, i) => [[0, .245, 0], [0, i / n * TAU + ruido(i, 4) * .3, 0], [1, .8 + ruido(i, 9) * .7, .82 + ruido(i, 2) * .4]])),
        malha(tubo([[0, .26, 0], [.01, .34, .01], [.04, .41, .02]], v => .016 + .006 * v, 8, 10), matFolha));
      const inteiro = () => juntar(malha(superficie(110, 84, ponto, true), pele), repetir(geoSemente, matSemente, posSem(sementes)), copa(10));
      // Metade cortada: pele em meia volta e a polpa clara por dentro
      const polpa = textura(512, 512, (c, l) => {
        const g = c.createRadialGradient(256, 236, 10, 256, 250, 262); g.addColorStop(0, '#fbe0d5'); g.addColorStop(.2, '#f2aca0'); g.addColorStop(.42, '#e2605a'); g.addColorStop(.75, '#cf2229'); g.addColorStop(1, '#b90a1a');
        c.fillStyle = g; c.fillRect(0, 0, l, l);
        for (let i = 0; i < 150; i++) { const a = i / 150 * TAU; c.strokeStyle = `rgba(255,205,190,${.05 + .16 * ruido(i, 3)})`; c.lineWidth = 2 + 5 * ruido(i, 8); c.beginPath(); c.moveTo(256 + Math.cos(a) * 46, 236 + Math.sin(a) * 74); c.lineTo(256 + Math.cos(a) * 205, 236 + Math.sin(a) * 235); c.stroke(); }
        const m = c.createRadialGradient(256, 200, 4, 256, 215, 66); m.addColorStop(0, 'rgba(250,228,216,.9)'); m.addColorStop(.6, 'rgba(250,214,200,.6)'); m.addColorStop(1, 'rgba(255,230,220,0)'); c.fillStyle = m; c.fillRect(150, 90, 212, 250);
      });
      const metade = () => {
        const corte = superficie(24, 60, (u, v) => { const [r, y] = em(v), s = u * 2 - 1, R = r * (1 + .035 * Math.sin((s > 0 ? 0 : Math.PI) * 3 + 1)); return [s * R, y, .012 * (1 - s * s) * Math.sin(Math.PI * v)]; });
        const p = corte.attributes.position, uv = corte.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / .62 + .5, (p.getY(i) + .05) / .7 + .5);
        return juntar(malha(superficie(60, 84, (u, v) => ponto(u * .5, v)), pele), repetir(geoSemente, matSemente, posSem(sementes.filter(s => s[0] > .02 && s[0] < .48))),
          malha(corte, fisico({ map: polpa, normalMap: normalDe(polpa.image, 1.4), roughness: .24, clearcoat: .8, emissive: '#ff6a60', emissiveMap: polpa, emissiveIntensity: .05 })), copa(8));
      };
      return [inteiro(), metade(), inteiro()];
    },

    /* ----- BAUNILHA: orquídea e favas enrugadas ----- */
    baunilha() {
      const matP = fisico({ color: '#fbf0cf', roughness: .55, clearcoat: .12, sheen: .5, sheenColor: '#fff6dd', side: T.DoubleSide, vertexColors: true, normalMap: TEX.riscos, normalScale: new T.Vector2(.28, .28), emissive: '#e8cf8a', emissiveIntensity: .1 });
      const petala = (larg, comp, curva, s) => superficie(18, 28, (u, v) => {
        const k = u * 2 - 1, w = larg * Math.pow(Math.sin(Math.PI * Math.pow(limitar(v * .97 + .015), .72)), .8);
        const onda = .022 * Math.sin(v * 15 + s) * Math.abs(k) ** 3 + .018 * Math.sin(v * 9 + k * 3 + s);
        return [k * w, .035 + curva * Math.sin(v * 2.1) - .16 * curva * v * v * 4 + .05 * k * k + onda, v * comp, [.86 + .16 * v, .84 + .17 * v, .66 + .36 * v]];
      });
      const labio = superficie(40, 22, (u, v) => { const a = u * TAU, r = .035 + .1 * v ** 1.6 + .014 * v * v * Math.sin(a * 6); return [Math.cos(a) * r, .03 + .1 * Math.sin(v * 1.9), Math.sin(a) * r * .85 + v * .2, [1, .82 - .16 * v + .2 * v * v, .34 + .3 * v]]; }, true);
      const flor = () => { const g = new T.Group(); [[.085, .36, .1, 0], [.085, .36, .1, 2.2], [.085, .34, .1, 4.1], [.12, .33, .13, 1.15], [.12, .33, .13, 5.2]].forEach(([w, c, k, a], i) => { const m = malha(petala(w, c, k, i * 1.7), matP); m.rotation.y = a + Math.PI; g.add(m); }); g.add(malha(labio, fisico({ color: '#f6cf55', roughness: .45, side: T.DoubleSide, vertexColors: true }))); return g; };
      const matFava = fisico({ color: '#2a130a', roughness: .42, clearcoat: .5, clearcoatRoughness: .3, normalMap: TEX.riscos, normalScale: new T.Vector2(.9, .9) });
      const fava = (s, x) => malha(tubo([[x - .04, -.5, 0], [x + .03 * s, -.2, .05], [x - .03, .12, -.02 * s], [x + .07 * s, .42, .03], [x + .16 * s, .52, .03]], (v, a) => .034 * Math.pow(Math.sin(Math.PI * limitar(v * .94 + .03)), .4) * (1 + .13 * Math.sin(a * 5 + v * 9) + .06 * Math.sin(a * 11)), 30, 70), matFava);
      return [flor(), juntar(fava(1, -.05), fava(-1, .06)), flor(), fava(1, 0)];
    },

    /* ----- COOKIES: desenho prensado, recheio irregular, mordida, metade e migalhas ----- */
    cookies() {
      const R = .34;
      const matB = fisico({ color: '#1e110c', roughness: .94, clearcoat: 0, sheen: .14, sheenRoughness: .7, sheenColor: '#6b4630', vertexColors: true, normalMap: TEX.poroso, normalScale: new T.Vector2(.75, .75) });
      const matR = fisico({ color: '#f7f1e4', roughness: .62, clearcoat: .1, vertexColors: true, normalMap: TEX.fino, normalScale: new T.Vector2(.4, .4), emissive: '#8a7f68', emissiveIntensity: .12 });
      const relevo = (r, a) => {                      // desenho prensado no biscoito
        const q = r / R; let h = 0;
        h += .013 * suave(.86, .9, q) * (.55 + .45 * suave(-.25, .25, Math.sin(a * 44)));                 // borda serrilhada
        h += .011 * Math.exp(-(((q - .77) / .022) ** 2));                                                 // anel
        const g = modulo(a, TAU / 12) - TAU / 24, px = q * Math.cos(g) - .575, py = q * Math.sin(g);
        h += .013 * suave(.1, .06, Math.hypot(px * 1.05, py * 1.35));                                      // gotas em volta
        h += .009 * Math.exp(-(((q - .4) / .02) ** 2));
        h += .014 * suave(.02, -.05, q - .13 - .15 * Math.abs(Math.cos(a * 3)));                          // flor no centro
        return h + .005 * (ruido(Math.cos(a) * q * 13, Math.sin(a) * q * 13) - .5);
      };
      const disco = (limite, s) => superficie(180, 46, (u, v) => {
        const a = u * TAU, lim = limite(a), topo = .74, q = limitar(v / topo), quebrou = lim < R * .985, lado = limitar((v - topo) / (.92 - topo)), baixo = limitar((v - .92) / .08);
        const ca = Math.cos(a), sa = Math.sin(a);
        const r = q * lim * (1 - .22 * baixo), b = lado > 0 ? .012 * Math.sin(lado * Math.PI) * (quebrou ? ruido(ca * 24 + 9, sa * 24 + lado * 5, s) * 2.6 - .9 : 1) : 0, h = relevo(r, a);
        const c = quebrou && lado > 0 ? 1.15 + .8 * ruido(ca * 34, sa * 34 + lado * 6, s) : .62 + h * 30 + .25 * (ruido(Math.cos(a) * r * 60, Math.sin(a) * r * 60, s) - .5);
        return [Math.cos(a) * (r + b), .062 + h * (1 - lado) - .066 * lado, Math.sin(a) * (r + b), c];
      }, true);
      const creme = limite => superficie(120, 20, (u, v) => {
        const a = u * TAU, lim = Math.min(limite(a) * (limite(a) < R * .985 ? .97 : 1), R * (.93 + .03 * ruido(Math.cos(a) * 3, Math.sin(a) * 3, 6))), t = v * Math.PI;
        const r = lim * Math.pow(Math.sin(t), .22) , y = .046 * Math.cos(t);
        return [Math.cos(a) * r, Math.sign(y) * Math.min(Math.abs(y), .043), Math.sin(a) * r, .93 + .12 * ruido(a * 5, v * 4)];
      }, true);
      const cheio = () => R;
      const mordido = a => {                          // duas mordidas que se cruzam
        let l = R; [[.0, .97, .4], [.62, 1.02, .34]].forEach(([ang, dist, raio]) => { const d = dist * R, k = d * Math.cos(a - ang), q = k * k - d * d + (raio * R * 1.35) ** 2; if (k > 0 && q > 0) l = Math.min(l, k - Math.sqrt(q)); });
        return l < R ? Math.max(.05, l + .018 * (ruido(Math.sin(a) * 22, 2) - .5) + .01 * (ruido(Math.sin(a) * 50, 5) - .5)) : R;
      };
      const metade = a => { const c = Math.cos(a); return c > .02 ? Math.min(R, Math.max(.012, (.1 + .035 * (ruido(Math.tan(a) * 2.2, 8) - .5) + .014 * (ruido(Math.tan(a) * 7, 3) - .5)) / c)) : R; };
      const montar = (lim, s) => {
        const cima = malha(disco(lim, s), matB, 0, .042), baixo = malha(disco(a => lim(-a), s + 3), matB, 0, -.042);
        baixo.rotation.x = Math.PI;
        return juntar(cima, baixo, malha(creme(lim), matR));
      };
      const migalha = s => { const g = new T.IcosahedronGeometry(.075, 4), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .5 + .6 * ruido(x * 18 + s, y * 18, z * 18) + .4 * ruido(x * 55 + s, y * 55, z * 55); p.setXYZ(i, x * k, y * k, z * k); c.push(k, k, k); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g; };
      const migalhas = () => juntar(...[[0, 0, 0, 1], [.17, .08, .03, .6], [-.14, .11, -.05, .45], [.06, -.15, .06, .5], [-.12, -.1, .04, .32]].map(([x, y, z, e], i) => { const m = malha(migalha(i * 7), matB, x, y, z); m.scale.setScalar(e * 1.2); m.rotation.set(i, i * 2, 0); return m; }));
      return [montar(cheio, 1), montar(mordido, 2), migalhas(), montar(metade, 3)];
    },

    /* ----- CRISTAL: prismas de gelo com miolo leitoso (creatina) ----- */
    cristal() {
      const fora = fisico({ color: '#f3f8ff', roughness: .05, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, flatShading: true, transparent: true, opacity: .3, envMapIntensity: 2.6, iridescence: .35, iridescenceIOR: 1.3, depthWrite: false });
      const dentro = fisico({ color: '#4d5d75', roughness: .1, clearcoat: .7, transparent: true, opacity: .78, flatShading: true, emissive: '#8fa6c6', emissiveIntensity: .12, envMapIntensity: 1.1, normalMap: TEX.poroso, normalScale: new T.Vector2(.22, .22) });
      const prisma = (r, h, s) => {                   // seis lados desiguais e pontas facetadas
        const lados = Array.from({ length: 6 }, (_, i) => [i / 6 * TAU + (ruido(i, s) - .5) * .35, r * (.78 + .4 * ruido(i, s, 4))]), pos = [];
        const anel = (y, e, dx = 0) => lados.map(([a, q]) => [Math.cos(a) * q * e + dx, y + (ruido(a, s, y * 9) - .5) * r * .5, Math.sin(a) * q * e]);
        const A = anel(-h * .3, 1), B = anel(h * .28, .94), topo = [r * .18, h * .58, 0], base = [-r * .1, -h * .5, 0];
        for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; pos.push(...A[i], ...B[i], ...A[j], ...A[j], ...B[i], ...B[j], ...B[i], ...topo, ...B[j], ...A[j], ...base, ...A[i]); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pos.filter((_, i) => i % 3 !== 2).map(q => q * 2), 2)); g.computeVertexNormals(); return g;
      };
      const pedra = (r, h, s, x = 0, y = 0, z = 0, rz = 0) => { const g = prisma(r, h, s), miolo = malha(g, dentro); miolo.scale.set(.9, .95, .9); const p = juntar(miolo, malha(g, fora)); p.position.set(x, y, z); p.rotation.set(rz * .4, s, rz); return p; };
      return [juntar(pedra(.13, .62, 1), pedra(.09, .42, 2, .14, -.08, .02, -.55), pedra(.075, .34, 3, -.12, -.1, .05, .6)), pedra(.14, .5, 5), juntar(pedra(.1, .4, 6), pedra(.07, .3, 8, -.1, .02, 0, .8))];
    },

    /* ----- LIMÃO: rodela com gomos suculentos, meia rodela e fruta inteira ----- */
    limao() {
      const face = textura(1024, 1024, (c) => {
        const cx = 512, disco = (r, cor) => { c.fillStyle = cor; c.beginPath(); c.arc(cx, cx, r, 0, 7); c.fill(); };
        disco(520, '#7fa61c'); disco(490, '#c9da86'); disco(474, '#e6ecc0'); disco(452, '#dfe7b6');
        const N = 10;
        for (let i = 0; i < N; i++) {
          c.save(); c.translate(cx, cx); c.rotate(i / N * TAU + (ruido(i, 1) - .5) * .06);
          const m = Math.PI / N - .018; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(-Math.sin(m) * 250, -Math.cos(m) * 250, -Math.sin(m) * 405, -Math.cos(m) * 412); c.quadraticCurveTo(0, -448, Math.sin(m) * 405, -Math.cos(m) * 412); c.quadraticCurveTo(Math.sin(m) * 250, -Math.cos(m) * 250, 0, -36); c.closePath(); c.clip();
          const g = c.createRadialGradient(0, 0, 30, 0, 0, 430); g.addColorStop(0, '#c9dc6a'); g.addColorStop(.45, '#9cbf2c'); g.addColorStop(1, '#7ba31a'); c.fillStyle = g; c.fillRect(-260, -470, 520, 470);
          for (let k = 0; k < 70; k++) {              // bolsinhas de suco
            const a = (ruido(k, i, 1) - .5) * 2 * m * 1.1, r0 = 60 + 330 * ruido(k, i, 2), comp = 50 + 70 * ruido(k, i, 3), lg = 7 + 11 * r0 / 400;
            c.save(); c.rotate(a); c.translate(0, -r0); const b = c.createLinearGradient(-lg, 0, lg, 0), cl = .12 + .34 * ruido(k, i, 5); b.addColorStop(0, 'rgba(110,145,20,.35)'); b.addColorStop(.45, `rgba(240,250,175,${cl})`); b.addColorStop(1, 'rgba(120,155,25,.3)');
            c.fillStyle = b; c.beginPath(); c.moveTo(0, comp * .5); c.quadraticCurveTo(-lg * 1.3, -comp * .2, 0, -comp * .5); c.quadraticCurveTo(lg * 1.3, -comp * .2, 0, comp * .5); c.fill(); c.restore();
          }
          c.restore();
        }
        disco(30, '#f1f5d6');
      });
      const matFace = fisico({ map: face, normalMap: normalDe(face.image, 2.2), roughness: .16, clearcoat: 1, clearcoatRoughness: .08, emissive: '#cfe45e', emissiveMap: face, emissiveIntensity: .05 });
      const matCasca = fisico({ color: '#5f8f16', roughness: .36, clearcoat: .55, clearcoatRoughness: .25, normalMap: TEX.casca, normalScale: new T.Vector2(.6, .6) });
      const matCorte = fisico({ color: '#c6db62', roughness: .2, clearcoat: 1, normalMap: TEX.riscos, normalScale: new T.Vector2(.7, .7), side: T.DoubleSide, emissive: '#7e9a20', emissiveIntensity: .15 });
      const rodela = ang => {
        const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(.34, .335, .085, Math.round(80 * DET), 1, false, 0, ang), [matCasca, matFace, matFace]));
        if (ang < 6.2) { const m = malha(new T.PlaneGeometry(.67, .085), matCorte); m.rotation.y = -Math.PI / 2; g.add(m); }
        return g;
      };
      const inteiro = malha(superficie(64, 48, (u, v) => { const a = -u * TAU, t = v * Math.PI, p = suave(.86, 1, v) * .05, r = .245 * Math.pow(Math.sin(t), .92) + p * Math.sin(t) * .5; return [Math.cos(a) * r, -.29 * Math.cos(t) + p, Math.sin(a) * r, .86 + .22 * ruido(Math.cos(a) * 2, Math.sin(a) * 2, v * 4)]; }, true), matCasca.clone());
      inteiro.material.vertexColors = true;
      return [rodela(TAU), rodela(Math.PI), rodela(TAU), inteiro];
    },

    /* ----- MELANCIA: fatias com polpa granulada, casca rajada e sementes em relevo ----- */
    melancia() {
      const face = textura(1024, 1024, (c, l) => {
        const g = c.createRadialGradient(512, 512, 0, 512, 512, 512); g.addColorStop(0, '#e8323f'); g.addColorStop(.62, '#df2636'); g.addColorStop(.8, '#ea5560'); g.addColorStop(.86, '#f6b9ae'); g.addColorStop(.895, '#f4f3d8'); g.addColorStop(.93, '#cfe0a0'); g.addColorStop(.955, '#4f8f3a'); g.addColorStop(1, '#174f22');
        c.fillStyle = g; c.fillRect(0, 0, l, l);
        for (let i = 0; i < 5200; i++) { const a = ruido(i, 1) * TAU * 3, r = 430 * Math.sqrt(ruido(i, 2.5, 7)), t = 1.5 + 4 * ruido(i, 3); c.fillStyle = i % 2 ? `rgba(255,150,145,${.1 + .22 * ruido(i, 4)})` : `rgba(150,8,24,${.08 + .2 * ruido(i, 5)})`; c.beginPath(); c.ellipse(512 + Math.cos(a) * r, 512 + Math.sin(a) * r, t, t * 2.2, a + 1.57, 0, 7); c.fill(); }
      });
      const casca = textura(1024, 128, (c, l, h) => { c.fillStyle = '#2c7a33'; c.fillRect(0, 0, l, h); for (let i = 0; i < 26; i++) { c.fillStyle = '#0f3d1a'; c.beginPath(); for (let y = 0; y <= h; y += 8) c.lineTo(i * 40 + 18 * ruido(y * .06, i) - 6, y); for (let y = h; y >= 0; y -= 8) c.lineTo(i * 40 + 16 + 18 * ruido(y * .06, i, 5), y); c.fill(); } });
      const matFace = fisico({ map: face, color: '#e6d2d2', normalMap: normalDe(face.image, 2.4), roughness: .36, clearcoat: .55, clearcoatRoughness: .2, emissive: '#ff4a50', emissiveMap: face, emissiveIntensity: .03 });
      const matCasca = fisico({ map: casca, roughness: .32, clearcoat: .6, normalMap: TEX.casca, normalScale: new T.Vector2(.2, .2) });
      // As laterais usam um pedaço da mesma textura: do centro da fruta até a casca
      const lado = R => { const g = new T.PlaneGeometry(R, .17), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + uv.getX(i) * .5, .5 + (uv.getY(i) - .5) * .16); return g; };
      const matSem = fisico({ color: '#150a08', roughness: .22, clearcoat: 1 });
      const fatia = (R, ang, n) => {
        const g = new T.Group(), c = new T.Mesh(new T.CylinderGeometry(R, R, .17, Math.round(60 * DET), 1, false, 0, ang), [matCasca, matFace, matFace]); g.add(c);
        [0, ang].forEach((a, i) => { const m = malha(lado(R), i ? matFace : matFace, Math.sin(a) * R / 2, 0, Math.cos(a) * R / 2); m.rotation.y = a - Math.PI / 2; if (!i) { m.rotation.y += Math.PI; m.scale.x = -1; m.material = matLado; } else m.material = matLado; g.add(m); });
        const s = []; for (let k = 0; k < n; k++) for (const l of [1, -1]) { const a = ang * (.14 + .72 * modulo(k * .618 + (l > 0 ? 0 : .3), 1)), r = R * (.42 + .32 * modulo(k * .37 + .1, 1)); s.push([[Math.sin(a) * r, .085 * l, Math.cos(a) * r], [0, a, 0], [.62, .34, 1]]); }
        g.add(repetir(new T.SphereGeometry(.026, 14, 10), matSem, s));
        // centraliza a fatia para ela girar em volta do próprio meio
        const m = R * (ang > 2 ? .42 : .6); g.children.forEach(f => { f.position.x -= Math.sin(ang / 2) * m; f.position.z -= Math.cos(ang / 2) * m; });
        return juntar(g);
      };
      const matLado = matFace.clone(); matLado.side = T.DoubleSide;
      return [fatia(.66, 1.0, 6), fatia(.44, Math.PI, 9), fatia(.6, 1.15, 6)];
    },

    /* ----- UVA: cacho com a "névoa" natural da casca ----- */
    uva() {
      const pele = textura(512, 256, (c, l, h) => { const d = c.createImageData(l, h); for (let y = 0; y < h; y++) for (let x = 0; x < l; x++) { const a = x / l * TAU, sn = Math.sin(y / h * Math.PI) * 1.6, n = nuvens(Math.cos(a) * sn + 5, Math.sin(a) * sn + 5, y / h * 4), k = suave(.4, .78, n) * .45, i = (y * l + x) * 4; d.data[i] = misturar(62, 158, k); d.data[i + 1] = misturar(14, 138, k); d.data[i + 2] = misturar(88, 192, k); d.data[i + 3] = 255; } c.putImageData(d, 0, 0); });
      const mat = fisico({ map: pele, roughness: .3, clearcoat: .7, clearcoatRoughness: .22, sheen: .5, sheenRoughness: .5, sheenColor: '#8f7fc0', emissive: '#3b0a55', emissiveIntensity: .3 });
      const matC = fisico({ color: '#6d7331', roughness: .7, clearcoat: .1, normalMap: TEX.riscos, normalScale: new T.Vector2(.8, .8) });
      const bola = new T.SphereGeometry(.105, Math.round(32 * DET) + 6, Math.round(24 * DET) + 4), cores = ['#ffffff', '#e2d3ee', '#c9b6e2', '#ffdcf2'];
      const lista = []; [[5, .15, .16], [6, .17, .02], [5, .145, -.12], [3, .09, -.25], [1, 0, -.37]].forEach(([n, r, y], l) => { for (let k = 0; k < n; k++) { const a = k / n * TAU + l * .7, e = .92 + .2 * ruido(k, l); lista.push([[Math.cos(a) * r, y + (ruido(k, l, 3) - .5) * .05, Math.sin(a) * r], [a, l, k], [e, e * 1.1, e]]); } });
      const cacho = () => juntar(repetir(bola, mat, lista, cores), malha(tubo([[0, .1, 0], [.01, .28, 0], [.05, .38, .02], [.1, .43, .02]], v => .017 + .008 * v ** 4, 10, 16), matC));
      const par = () => juntar(repetir(bola, mat, [[[-.1, -.06, 0], [1, 2, 0], [1.15, 1.28, 1.15]], [[.11, -.02, .03], [2, 0, 1], [1.08, 1.2, 1.08]]], cores),
        malha(tubo([[-.1, .06, 0], [-.05, .17, 0], [.01, .24, .01]], () => .01, 8, 10), matC), malha(tubo([[.11, .1, .03], [.07, .18, .02], [.01, .24, .01], [.0, .33, .01]], () => .011, 8, 12), matC));
      return [cacho(), par(), cacho()];
    }
  };

  // Entrega uma cópia da variação "n". A receita só é feita uma vez.
  const guardados = {};
  const variacoes = nome => guardados[nome] ??= INGREDIENTES[nome]().map(o => {
    const caixa = new T.Group(); caixa.add(o);
    caixa.traverse(m => { m.castShadow = m.receiveShadow = !m.material?.transparent; });
    return caixa;
  });
  const criarIngrediente = (nome, n = 0) => { const v = variacoes(nome); return v[n % v.length].clone(); };

  /* ---------- 7.4 FRAGMENTOS DO FUNDO ----------
     Centenas de pedaços de ferro. Cada "forma" diz onde cada pedaço fica,
     e o scroll leva os pedaços de uma forma para a outra. */
  const QTD_F = CELULAR ? E.fragmentosCelular : E.fragmentos;
  const geoF = new T.CylinderGeometry(1, .82, .34, 5).toNonIndexed();
  { const q = geoF.attributes.position;                // entorta os cantos para parecer ferro quebrado
    for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), k = n => ruido(x * 3 + 20, y * 3 + 20, z * 3 + n) - .5; q.setXYZ(i, x + k(3) * .5, y + k(11) * .22, z + k(19) * .5); } }
  geoF.computeVertexNormals();
  const fragmentos = new T.InstancedMesh(geoF, new T.MeshStandardMaterial({ metalness: .9, roughness: .5, flatShading: true, normalMap: TEX.fino, normalScale: new T.Vector2(.45, .45), roughnessMap: TEX.manchas }), QTD_F);
  fragmentos.frustumCulled = false;
  mundo.add(fragmentos);

  const dadosF = Array.from({ length: QTD_F }, (_, i) => {
    const sorte = Math.random();
    fragmentos.setColorAt(i, new T.Color(sorte < .08 ? '#d0101d' : sorte < .13 ? '#d2a94f' : sorte < .24 ? '#a4a8ae' : '#3a3d42'));
    return {
      tamanho: new T.Vector3(sorteio(.12, .25), sorteio(.12, .22), sorteio(.12, .25)),
      atraso: Math.random(), fase: sorteio(0, 6.28),
      direcao: new T.Vector3(sorteio(-1, 1), sorteio(-1, 1), sorteio(-.3, 1)).normalize().multiplyScalar(sorteio(1.5, 4)),
      desvio: new T.Vector2()
    };
  });

  const CIMA = new T.Vector3(0, 1, 0);
  // "ponto" devolve [x, y, z, nx, ny, nz]: a posição e para onde a superfície aponta
  function montarForma(ponto, centro, escala = 1, inclinacao = [0, 0, 0]) {
    const e = new T.Euler(...inclinacao), n = new T.Vector3();
    return Array.from({ length: QTD_F }, () => {
      const [x, y, z, nx, ny, nz] = ponto();
      const p = new T.Vector3(x, y, z).multiplyScalar(escala).applyEuler(e).add(centro);
      n.set(nx, ny, nz).normalize().applyEuler(e);
      const q = new T.Quaternion().setFromUnitVectors(CIMA, n).multiply(new T.Quaternion().setFromAxisAngle(CIMA, sorteio(0, 6.28)));
      return { p, q };
    });
  }
  const FORMAS = {
    // Halter deitado: barra no meio e anilhas dos dois lados
    halter() {
      const a = sorteio(0, 6.283), lado = Math.random() < .5 ? -1 : 1, s = Math.random();
      if (s < .13) return [sorteio(-3, 3), Math.cos(a) * .2, Math.sin(a) * .2, 0, Math.cos(a), Math.sin(a)];
      const grande = s < .68, R = grande ? 2.35 : 1.6, x0 = grande ? 3.3 : 4.1;
      if (Math.random() < .5) return [lado * (x0 + sorteio(-.3, .3)), Math.cos(a) * R, Math.sin(a) * R, 0, Math.cos(a), Math.sin(a)];
      const r = R * Math.sqrt(sorteio(.02, 1)), f = Math.random() < .5 ? -1 : 1;
      return [lado * x0 + f * .34, Math.cos(a) * r, Math.sin(a) * r, f, 0, 0];
    },
    // Pedaços soltos em volta de tudo
    espalhado() {
      const a = sorteio(0, 6.283), r = sorteio(2.6, 7.5);
      return [Math.cos(a) * r * 1.3, Math.sin(a) * r * .8, sorteio(-3.5, 1), sorteio(-1, 1), sorteio(-1, 1), sorteio(-1, 1)];
    },
    // Anel de pedaços girados em volta do pote aberto
    anel() {
      const a = sorteio(0, 6.283), r = 3.5 + (Math.random() + Math.random() - 1) * 1.1;
      return [Math.cos(a) * r, Math.sin(a) * r, sorteio(-1, .6), sorteio(-1, 1), sorteio(-1, 1), sorteio(-1, 1)];
    },
    // Anilha de frente
    anilha() {
      const a = sorteio(0, 6.283), s = Math.random();
      const r = s < .42 ? sorteio(3.1, 3.7) : s < .62 ? sorteio(.6, 1.1) : 1.1 + 2 * Math.sqrt(Math.random());
      return [Math.cos(a) * r, Math.sin(a) * r, s < .62 ? .3 : 0, Math.cos(a) * .25, Math.sin(a) * .25, 1];
    },
    // Marcador de mapa
    marcador() {
      const a = sorteio(0, 6.283);
      if (Math.random() < .62) {
        const b = sorteio(.5, 1.6), R = 1.7;       // anel grosso no topo
        const t = sorteio(0, 6.283), m = .62;
        return [Math.cos(a) * (R + m * Math.cos(t)) * .85, 1.1 + Math.sin(a) * (R + m * Math.cos(t)) * .85, Math.sin(t) * m * b * .7, Math.cos(a) * Math.cos(t), Math.sin(a) * Math.cos(t), Math.sin(t)];
      }
      const k = Math.sqrt(Math.random()), L = 1.75 * k;
      return [Math.cos(a) * L, -3 + 2.9 * k, Math.sin(a) * L * .4, Math.cos(a), -.4, Math.sin(a)];
    },
    // Kettlebell
    kettlebell() {
      const a = sorteio(0, 6.283);
      if (Math.random() < .68) {
        const v = sorteio(-.9, 1), k = Math.sqrt(1 - v * v);
        return [Math.cos(a) * k * 1.75, v * 1.65 - .6, Math.sin(a) * k * 1.75, Math.cos(a) * k, v, Math.sin(a) * k];
      }
      const b = sorteio(-.35, Math.PI + .35), m = .27;  // alça
      return [Math.cos(b) * (1.05 + m * Math.cos(a)), 1.15 + Math.sin(b) * (1.15 + m * Math.cos(a)), Math.sin(a) * m, Math.cos(b) * Math.cos(a), Math.sin(b) * Math.cos(a), Math.sin(a)];
    }
  };
  let formas = [];

  /* ---------- 7.5 PARTÍCULAS DO MOUSE ---------- */
  const QTD_P = CELULAR ? E.particulasCelular : E.particulas;
  const pPos = new Float32Array(QTD_P * 3), pCor = new Float32Array(QTD_P * 3), pTam = new Float32Array(QTD_P);
  const dadosP = Array.from({ length: QTD_P }, (_, i) => {
    const c = new T.Color(['#ffffff', '#c9ced6', '#ffc75c', '#ff2c3c'][Math.floor(Math.random() ** .8 * 4)]);
    c.toArray(pCor, i * 3);
    pTam[i] = sorteio(.018, .06) * (Math.random() < .06 ? 2 : 1);
    return { a: sorteio(0, 6.28), r: .22 + Math.random() ** 2 * 1.25, v: sorteio(.8, 2.6) * (Math.random() < .85 ? 1 : -1), inc: sorteio(-1.1, 1.1), gira: sorteio(0, 3.14), forca: sorteio(18, 70), vx: 0, vy: 0, vz: 0 };
  });
  const geoP = new T.BufferGeometry();
  geoP.setAttribute('position', new T.BufferAttribute(pPos, 3));
  geoP.setAttribute('cor', new T.BufferAttribute(pCor, 3));
  geoP.setAttribute('tamanho', new T.BufferAttribute(pTam, 1));
  const matPontos = (blending) => new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending,
    uniforms: { altura: { value: 1 }, brilho: { value: 1 } },
    vertexShader: `attribute vec3 cor; attribute float tamanho; uniform float altura; varying vec3 vCor;
      void main(){ vCor = cor; vec4 p = modelViewMatrix * vec4(position,1.); gl_PointSize = tamanho * altura / -p.z; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform float brilho; varying vec3 vCor;
      void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8); gl_FragColor = vec4(vCor, a * brilho); }`
  });
  const particulas = new T.Points(geoP, matPontos(T.AdditiveBlending));
  particulas.frustumCulled = false;
  mundo.add(particulas);

  /* ---------- 7.6 EXPLOSÃO DO SABOR ---------- */
  // a) Fita de líquido que dá a volta no pote
  const fita = (() => {
    const N = CELULAR ? 200 : 320, M = CELULAR ? 14 : 22, posF = [], centro = [], aT = [], idx = [];
    const pts = Array.from({ length: 60 }, (_, i) => {
      const t = i / 59, a = t * Math.PI * 2 * 2.1 + .6;
      const r = misturar(.15, 1.45, suave(0, .3, t)) + .12 * Math.sin(t * 17);
      return new T.Vector3(Math.cos(a) * r, 1.25 + .75 * Math.sin(limitar(t / .3) * Math.PI) - 2.4 * suave(.12, 1, t), Math.sin(a) * r);
    });
    const curva = new T.CatmullRomCurve3(pts), eixos = curva.computeFrenetFrames(N);
    for (let i = 0; i <= N; i++) {
      const t = i / N, c = curva.getPointAt(t);
      const g = .1 + .05 * Math.sin(t * 38) + .045 * Math.sin(t * 21 + 1);   // grossura irregular
      for (let j = 0; j <= M; j++) {
        const a = j / M * Math.PI * 2;
        const v = c.clone().addScaledVector(eixos.normals[i], Math.cos(a) * g).addScaledVector(eixos.binormals[i], Math.sin(a) * g * 1.5);
        posF.push(v.x, v.y, v.z); centro.push(c.x, c.y, c.z); aT.push(t);
        if (i < N && j < M) { const k = i * (M + 1) + j; idx.push(k, k + M + 1, k + 1, k + 1, k + M + 1, k + M + 2); }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(posF, 3));
    geo.setAttribute('centro', new T.Float32BufferAttribute(centro, 3));
    geo.setAttribute('aT', new T.Float32BufferAttribute(aT, 1));
    geo.setIndex(idx); geo.computeVertexNormals();
    const mat = fisico({ roughness: .16, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.25, side: T.DoubleSide });
    const u = { cabeca: { value: 0 }, cauda: { value: 0 }, tempo: { value: 0 } };
    mat.onBeforeCompile = s => {           // a fita nasce em uma ponta e termina na outra
      Object.assign(s.uniforms, { uCabeca: u.cabeca, uCauda: u.cauda, uTempo: u.tempo });
      s.vertexShader = 'attribute vec3 centro; attribute float aT; uniform float uCabeca, uCauda, uTempo;\n' + s.vertexShader.replace('#include <begin_vertex>', `
        float g = smoothstep(uCauda, uCauda + .16, aT) * (1. - smoothstep(uCabeca - .1, uCabeca, aT));
        vec3 transformed = mix(centro, position, g * (1. + .25 * sin(aT * 50. - uTempo * 7.)));
        transformed.y += .05 * sin(aT * 24. - uTempo * 4.);`);
    };
    const m = new T.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; mundo.add(m);
    return { m, u, mat };
  })();

  // b) Gotas e c) nuvem de pó
  const QTD_G = CELULAR ? 26 : 54;
  const gotas = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), fita.mat.clone(), QTD_G);
  gotas.material.onBeforeCompile = () => {};
  gotas.frustumCulled = false; gotas.visible = false; mundo.add(gotas);
  const dadosG = Array.from({ length: QTD_G }, () => ({ p: new T.Vector3(), v: new T.Vector3(), s: 0 }));

  const QTD_PO = CELULAR ? 120 : 260;
  const geoPo = new T.BufferGeometry();
  geoPo.setAttribute('position', new T.BufferAttribute(new Float32Array(QTD_PO * 3), 3));
  geoPo.setAttribute('cor', new T.BufferAttribute(new Float32Array(QTD_PO * 3), 3));
  geoPo.setAttribute('tamanho', new T.BufferAttribute(new Float32Array(QTD_PO).map(() => sorteio(.12, .6)), 1));
  const nuvem = new T.Points(geoPo, matPontos(T.NormalBlending));
  nuvem.visible = false; nuvem.frustumCulled = false; mundo.add(nuvem);
  const velPo = Array.from({ length: QTD_PO }, () => new T.Vector3());

  // d) Ingredientes
  let pedacos = [], tempoExplosao = 99;
  const boca = new T.Vector3();                 // boca do pote, de onde tudo sai

  let linhaPote = null;
  function explodirSabor() {
    const i = estado.produto, pote = potes[i], sabor = PRODUTOS[i].sabores[estado.sabores[i]];

    // Os ingredientes antigos encolhem e somem
    pedacos.forEach(k => gsap.to(k, { escala: 0, duration: .3, onComplete: () => mundo.remove(k.obj) }));
    antigos.push(...pedacos); pedacos = [];

    // Pulo + giro do pote. No meio do giro o rótulo é trocado sem ninguém ver.
    linhaPote?.progress(1).kill();
    potes.forEach((o, n) => { if (o.saborNoRotulo !== estado.sabores[n] && n !== i) o.pintar(estado.sabores[n]); });
    const k = pote.pulo;
    const soltar = () => { boca.set(0, pote.h * .5, 0).multiplyScalar(pote.grupo.scale.x).add(pote.grupo.position); lancar(sabor); };
    if (MENOS_MOVIMENTO) { pote.pintar(estado.sabores[i]); soltar(); tempoExplosao = 5; return; }
    linhaPote = gsap.timeline()
      .set(k, { y: 0, giro: 0, tampa: 0, tampaGiro: 0 })
      .to(k, { y: -.16, duration: .16, ease: 'power2.out' })
      .to(k, { y: .32, duration: .3, ease: 'power3.out' })
      .to(k, { giro: Math.PI * 2, duration: 1.05, ease: 'power3.out' }, .12)
      .call(() => pote.pintar(estado.sabores[i]), null, .24)
      .to(k, { tampa: 1.15, tampaGiro: 5.2, duration: .55, ease: 'power3.out' }, .28)
      .call(soltar, null, .34)
      .to(k, { y: 0, duration: .8, ease: 'bounce.out' }, .62)
      .to(k, { tampa: 0, tampaGiro: Math.PI * 4, duration: .75, ease: 'power2.in' }, 1.5);
  }
  const antigos = [];

  function lancar(sabor) {
    tempoExplosao = 0;
    const escala = CELULAR ? .62 : 1, total = CELULAR ? E.ingredientesCelular : E.ingredientes;
    pedacos = Array.from({ length: total }, (_, n) => {
      const obj = criarIngrediente(sabor.ingrediente, n);     // n escolhe a variação
      mundo.add(obj);
      const naTela = n % 4 === 0;                // 1 em cada 4 voa em direção à tela
      const a = n / total * Math.PI * 2 + sorteio(-.2, .2);
      return {
        obj, p: boca.clone(), naTela,
        v: new T.Vector3(Math.cos(a) * sorteio(1.5, 4.5) * escala, sorteio(3, 6), naTela ? sorteio(6, 8.5) : Math.sin(a) * 3),
        rot: new T.Vector3(sorteio(-3, 3), sorteio(-3, 3), sorteio(-3, 3)),
        a, raio: sorteio(1.75, 2.75) * (CELULAR ? .56 : 1), alt: sorteio(-1.05, 1.25) * (CELULAR ? .85 : 1),
        vel: sorteio(.16, .3), escala: sorteio(.62, 1.05) * (CELULAR ? .6 : .95)
      };
    });
    const cor = new T.Color(sabor.ingrediente === 'chocolate' ? '#3a190b' : sabor.cor);
    fita.mat.color.copy(cor); gotas.material.color.copy(cor);
    dadosG.forEach(g => { g.p.copy(boca); g.s = sorteio(.025, .1) * escala; g.v.set(sorteio(-3.2, 3.2) * escala, sorteio(2.5, 7), sorteio(-2, 5)); });
    const pp = geoPo.attributes.position, pc = geoPo.attributes.cor, corPo = new T.Color(sabor.po).convertLinearToSRGB();
    velPo.forEach((v, i) => {
      pp.setXYZ(i, boca.x + sorteio(-.3, .3), boca.y, boca.z + sorteio(-.3, .3)); pc.setXYZ(i, corPo.r, corPo.g, corPo.b);
      const a = sorteio(0, 6.28), f = sorteio(.2, 2.6) * escala; v.set(Math.cos(a) * f, sorteio(1, 4.2), Math.sin(a) * f);
    });
    pc.needsUpdate = true;
  }

  /* ---------- 7.7 POSIÇÕES POR SEÇÃO ----------
     Ordem das seções com data-cena no HTML:
     0 palco, 1 por dentro, 2 produtos, 3 entrega, 4 dúvidas, 5 final */
  const carrossel = { pos: 0, alvo: 0, arraste: 0 };
  let L = 10, A = 5.67, estreito = false;        // largura e altura visíveis do mundo 3D
  const secoes = $$('[data-cena]');
  let topos = [];

  function posicao(secao, i) {
    const n = PRODUTOS.length, ativo = i === estado.produto;
    const some = { x: 0, y: 5.5, z: -2, s: .001, ry: 3, e: 0 };
    if (secao === 0) {
      const d = modulo(i - carrossel.pos + n / 2, n) - n / 2, m = Math.abs(d);
      const base = estreito ? .84 : 1.14;
      return {
        x: d * (estreito ? L * .74 : Math.min(3.5, L * .36)), y: (estreito ? .62 : .5) + m * .12, z: -m * 2.1,
        s: base * (1 - m * .12) * (1 - suave(1.12, 1.5, m)) + .001, ry: d * -.7, e: 0
      };
    }
    if (secao === 1) return ativo
      ? { x: estreito ? 0 : L * .22, y: estreito ? .85 : -.05, z: 0, s: (estreito ? .52 : .84) * Math.min(1.15, 2.05 / PRODUTOS[i].pote.altura), ry: -.35, e: 1 }
      : { ...some, x: i * 2 - 2 };
    if (secao === 5) return {
      x: (estreito ? 0 : L * .24) + (i - 1) * (estreito ? .82 : 1.55), y: (estreito ? .55 : -.5) - (2.05 - PRODUTOS[i].pote.altura) / 2 * (estreito ? .48 : .85),
      z: i === 1 ? .5 : 0, s: estreito ? .48 : .85, ry: (1 - i) * .3, e: 0
    };
    return some;
  }

  function redimensionar() {
    const l = innerWidth, a = innerHeight;
    renderer.setPixelRatio(nitidez);
    renderer.setSize(l, a, false);
    camera.aspect = l / a; camera.updateProjectionMatrix();
    A = 2 * camera.position.z * Math.tan(T.MathUtils.degToRad(camera.fov / 2)); L = A * camera.aspect;
    const antes = estreito; estreito = camera.aspect < .95;
    particulas.material.uniforms.altura.value = nuvem.material.uniforms.altura.value = a * nitidez * 1.6;
    if (!formas.length || antes !== estreito) {
      const v = (x, y, z) => new T.Vector3(x, y, z), c = estreito;
      formas = [
        montarForma(FORMAS.halter, v(0, c ? 1.1 : .9, -6.5), c ? .72 : 1.2, c ? [0, .35, 1.05] : [0, .2, .5]),
        montarForma(FORMAS.anel, v(c ? 0 : L * .32, c ? 1.2 : 0, -4), c ? .62 : 1, [0, -.35, 0]),
        montarForma(FORMAS.anilha, v(c ? 0 : 1.5, 0, -5), c ? .75 : 1.15, [-.25, -.3, 0]),
        montarForma(FORMAS.marcador, v(c ? 0 : 3.6, 0, -4.5), c ? .7 : 1.05, [0, -.4, 0]),
        montarForma(FORMAS.espalhado, v(0, 0, -7), c ? .9 : 1.35),
        montarForma(FORMAS.kettlebell, v(c ? 0 : 3.6, c ? 1.6 : .8, -4), c ? .75 : 1.3, [0, .4, 0])
      ];
    }
    medirSecoes();
  }
  const medirSecoes = () => { topos = secoes.map(s => s.getBoundingClientRect().top + scrollY); };

  // Devolve um número contínuo: 0 = palco, 1.5 = na metade entre "por dentro" e "produtos"
  function secaoAtual() {
    let f = 0;
    for (let i = 1; i < topos.length; i++) f += suave(innerHeight, innerHeight * .12, topos[i] - rolagem);
    return f;
  }

  /* ---------- MOUSE E DEDO ---------- */
  const mouse = { x: 0, y: 0, ativo: false, frente: new T.Vector3(), fundo: new T.Vector3(0, 0, -4) };
  const mover = (x, y) => { mouse.x = x / innerWidth * 2 - 1; mouse.y = 1 - y / innerHeight * 2; mouse.ativo = true; };
  const empurrar = f => dadosP.forEach(d => { const a = sorteio(0, 6.28), k = sorteio(.3, 1) * f; d.vx += Math.cos(a) * k; d.vy += Math.sin(a) * k; d.vz += sorteio(-.5, .5) * f; });
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') mover(e.clientX, e.clientY); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { mouse.ativo = false; });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') empurrar(9); });
  // No celular as partículas seguem o dedo, inclusive enquanto a página rola
  addEventListener('touchstart', e => { mover(e.touches[0].clientX, e.touches[0].clientY); empurrar(4); }, { passive: true });
  addEventListener('touchmove', e => mover(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  addEventListener('touchend', () => { mouse.ativo = false; empurrar(11); }, { passive: true });

  /* ---------- 7.8 REPETIÇÃO (roda a cada quadro) ---------- */
  const m4 = new T.Matrix4(), v3 = new T.Vector3(), q4 = new T.Quaternion(), e3 = new T.Vector3(), eixo = new T.Vector3(), q5 = new T.Quaternion();
  const luzP = new T.Vector3(), centroP = new T.Vector3();
  let rolagem = scrollY, velRolagem = 0, anterior = performance.now(), tempo = 0, lentos = 0;

  function noPlano(z, saida) {       // converte a posição do mouse na tela para o mundo 3D
    const k = (camera.position.z - z) / camera.position.z;
    return saida.set(mouse.x * L / 2 * k, mouse.y * A / 2 * k, z);
  }

  function quadro(agora) {
    requestAnimationFrame(quadro);
    const real = (agora - anterior) / 1000; anterior = agora;
    if (document.hidden) return;
    const dt = Math.min(real, .04);
    tempo += dt;

    // Se o aparelho não estiver dando conta, reduz a nitidez sozinho
    if (real < .5) lentos = real > .03 ? lentos + 1 : Math.max(0, lentos - 1);
    if (lentos > 50 && nitidez > 1) { nitidez = Math.max(1, nitidez - .35); lentos = 0; redimensionar(); }

    const antes = rolagem;
    rolagem = MENOS_MOVIMENTO ? scrollY : misturar(rolagem, scrollY, 1 - Math.exp(-9 * dt));
    velRolagem = (rolagem - antes) / Math.max(dt, .001) / innerHeight;
    const f = secaoAtual(), base = Math.min(Math.floor(f), secoes.length - 2), t = f - base;
    const noPalco = 1 - suave(.05, .6, f);

    // MOUSE
    noPlano(0, mouse.frente); noPlano(-4, mouse.fundo);
    const suavizar = 1 - Math.exp(-8 * dt);
    if (!mouse.ativo) luzP.lerp(v3.set(Math.sin(tempo * .5) * 2.4, 1 + Math.cos(tempo * .4), 0), suavizar * .3);
    else luzP.lerp(mouse.frente, suavizar);
    luzMouse.position.set(luzP.x, luzP.y, 2.6);
    luzMouseFundo.position.set(luzP.x * 1.44, luzP.y * 1.44, -1.9);

    // POTES
    carrossel.pos = misturar(carrossel.pos, carrossel.alvo - carrossel.arraste, 1 - Math.exp(-(MENOS_MOVIMENTO ? 60 : 7) * dt));
    const passou = Math.max(0, rolagem - topos[5]) / innerHeight * A;   // no fim da página os potes sobem junto com o texto
    potes.forEach((o, i) => {
      const a = posicao(base, i), b = posicao(base + 1, i), k = o.pulo;
      const ativo = i === estado.produto;
      const flutua = MENOS_MOVIMENTO ? 0 : Math.sin(tempo * 1.1 + i * 2) * .045;
      o.grupo.position.set(misturar(a.x, b.x, t), misturar(a.y, b.y, t) + flutua + k.y + passou, misturar(a.z, b.z, t));
      o.grupo.scale.setScalar(misturar(a.s, b.s, t));
      o.grupo.visible = o.grupo.scale.x > .02;
      const girar = f > .5 && f < 2 && !MENOS_MOVIMENTO ? (rolagem - topos[1]) / innerHeight * .9 : 0;
      o.giro.rotation.y = misturar(a.ry, b.ry, t) + k.giro + girar + (ativo || f > 4 ? luzP.x * .1 : 0);
      o.grupo.rotation.x = .08 - (ativo ? luzP.y * .05 : 0) + misturar(a.e, b.e, t) * .12;
      o.desmontar(suave(.35, 1, misturar(a.e, b.e, t)));
    });

    // FRAGMENTOS
    const de = formas[base], para = formas[base + 1];
    for (let i = 0; i < QTD_F; i++) {
      const d = dadosF[i], a = de[i], b = para[i];
      const ti = suave(0, 1, limitar(t * 1.5 - d.atraso * .5)), solto = Math.sin(ti * Math.PI);
      v3.lerpVectors(a.p, b.p, ti).addScaledVector(d.direcao, solto);
      if (!MENOS_MOVIMENTO) { v3.y += Math.sin(tempo * .8 + d.fase) * .035; v3.z += Math.cos(tempo * .6 + d.fase) * .05; }
      // foge do mouse e volta devagar
      let dx = 0, dy = 0;
      if (mouse.ativo) {
        const kx = (9 - v3.z) / 13;
        const ex = v3.x - mouse.fundo.x * kx, ey = v3.y - mouse.fundo.y * kx, dist = Math.hypot(ex, ey) + .001;
        const forca = Math.max(0, 1 - dist / 1.9) ** 2 * 1.5 * E.forcaDoMouse; dx = ex / dist * forca; dy = ey / dist * forca;
      }
      d.desvio.x += (dx - d.desvio.x) * suavizar * .7; d.desvio.y += (dy - d.desvio.y) * suavizar * .7;
      v3.x += d.desvio.x; v3.y += d.desvio.y;
      const mexido = solto * 3 + (Math.abs(d.desvio.x) + Math.abs(d.desvio.y)) * 1.6;
      q4.slerpQuaternions(a.q, b.q, ti);
      if (mexido > .01) q4.multiply(q5.setFromAxisAngle(eixo.copy(d.direcao).normalize(), mexido));
      fragmentos.setMatrixAt(i, m4.compose(v3, q4, e3.copy(d.tamanho).multiplyScalar(estreito ? 1.05 : 1.2)));
    }
    fragmentos.instanceMatrix.needsUpdate = true;
    fragmentos.rotation.set(luzP.y * -.012, luzP.x * .018, 0);

    // PARTÍCULAS: cada uma tem sua órbita em volta do mouse, presa por uma "mola"
    const pote = potes[estado.produto].grupo;
    centroP.copy(mouse.ativo ? mouse.frente : f < 1.6 || f > 4.4 ? pote.position : luzP);
    const abre = mouse.ativo ? 1 : (estreito ? 1.25 : 2);
    for (let i = 0; i < QTD_P; i++) {
      const d = dadosP[i], n = i * 3;
      d.a += d.v * dt * E.velocidadeParticulas * (MENOS_MOVIMENTO ? .1 : 1);
      const r = d.r * abre, ox = Math.cos(d.a) * r, oy = Math.sin(d.a) * r * Math.cos(d.inc), oz = Math.sin(d.a) * r * Math.sin(d.inc);
      const cg = Math.cos(d.gira), sg = Math.sin(d.gira);
      const ax = centroP.x + ox * cg - oy * sg, ay = centroP.y + ox * sg + oy * cg, az = .9 + oz;
      const freio = Math.exp(-6.5 * dt);
      d.vx = (d.vx + (ax - pPos[n]) * d.forca * dt) * freio;
      d.vy = (d.vy + (ay - pPos[n + 1]) * d.forca * dt + velRolagem * dt * d.forca * .55) * freio;  // rolar a página estica o enxame
      d.vz = (d.vz + (az - pPos[n + 2]) * d.forca * dt) * freio;
      pPos[n] += d.vx * dt; pPos[n + 1] += d.vy * dt; pPos[n + 2] += d.vz * dt;
    }
    geoP.attributes.position.needsUpdate = true;

    // EXPLOSÃO DO SABOR
    tempoExplosao += dt;
    const te = tempoExplosao;
    for (const k of pedacos) {
      if (te < .85) { k.v.y -= 9.5 * dt; k.p.addScaledVector(k.v, dt); }
      else {                                 // depois do voo, entram em órbita no pote
        k.a += k.vel * dt;
        const alvo = v3.set(pote.position.x + Math.cos(k.a) * k.raio, pote.position.y + k.alt + Math.sin(tempo + k.a * 3) * .08, Math.sin(k.a) * k.raio * .8 - .1);
        if (mouse.ativo) {                   // o mouse empurra os ingredientes
          const ex = k.p.x - mouse.frente.x, ey = k.p.y - mouse.frente.y, dist = Math.hypot(ex, ey) + .001;
          const fz = Math.max(0, 1 - dist / 1.1) * 1.3; alvo.x += ex / dist * fz; alvo.y += ey / dist * fz;
        }
        if (MENOS_MOVIMENTO) k.p.copy(alvo);
        k.v.multiplyScalar(Math.exp(-4.5 * dt)).addScaledVector(alvo.sub(k.p), 11 * dt);
        k.p.addScaledVector(k.v, dt);
      }
      const giroK = MENOS_MOVIMENTO ? 0 : misturar(1.6, .22, suave(.4, 2, te)) * dt;
      k.obj.rotation.x += k.rot.x * giroK; k.obj.rotation.y += k.rot.y * giroK; k.obj.rotation.z += k.rot.z * giroK;
      k.obj.position.copy(k.p); k.obj.scale.setScalar(k.escala * suave(0, .22, te) * noPalco + .0001);
      k.obj.visible = noPalco > .01;
    }
    for (let i = antigos.length - 1; i >= 0; i--) { const k = antigos[i]; k.obj.scale.setScalar(Math.max(.0001, k.escala)); if (k.escala <= 0) antigos.splice(i, 1); }

    fita.m.visible = te < 3.4 && noPalco > .5;
    if (fita.m.visible) {
      fita.u.tempo.value = tempo;
      fita.u.cabeca.value = suave(0, 1.25, te) * 1.12;
      fita.u.cauda.value = suave(1.7, 3.3, te) * 1.1 - .17;
      fita.m.position.copy(pote.position); fita.m.rotation.y = -te * 1.1; fita.m.scale.setScalar(estreito ? .72 : 1.12);
    }
    gotas.visible = te < 2 && noPalco > .5;
    if (gotas.visible) {
      dadosG.forEach((g, i) => {
        g.v.y -= 9.5 * dt; g.p.addScaledVector(g.v, dt);
        const alonga = 1 + Math.min(.8, g.v.length() * .08);
        gotas.setMatrixAt(i, m4.compose(g.p, q4.setFromUnitVectors(CIMA, eixo.copy(g.v).normalize()), e3.set(g.s, g.s * alonga, g.s)));
      });
      gotas.instanceMatrix.needsUpdate = true;
    }
    nuvem.visible = te < 2.4 && noPalco > .5;
    if (nuvem.visible) {
      const pp = geoPo.attributes.position, fr = Math.exp(-2.4 * dt);
      velPo.forEach((v, i) => { v.multiplyScalar(fr); pp.setXYZ(i, pp.getX(i) + v.x * dt, pp.getY(i) + v.y * dt, pp.getZ(i) + v.z * dt); });
      pp.needsUpdate = true;
      nuvem.material.uniforms.brilho.value = .38 * (1 - suave(.3, 2.4, te));
    }

    renderer.render(mundo, camera);
  }

  /* ---------- FOTOS DOS POTES (cards e sacola) ---------- */
  const fotos = {};
  const camFoto = new T.PerspectiveCamera(24, .82, .1, 30); camFoto.position.set(0, .55, 7.6);
  const cenaFoto = new T.Scene(); cenaFoto.environment = mundo.environment;
  const luzFoto = new T.DirectionalLight(0xffffff, 2.2); luzFoto.position.set(-2, 3, 5); cenaFoto.add(luzFoto);
  function foto(i, sabor) {
    const chave = i + '-' + sabor;
    if (fotos[chave]) return fotos[chave];
    const o = potes[i], antigo = o.saborNoRotulo;
    const guardadoPulo = { ...o.pulo }, pos = o.grupo.position.clone(), esc = o.grupo.scale.x, rx = o.grupo.rotation.x, ry = o.giro.rotation.y, vis = o.grupo.visible;
    Object.assign(o.pulo, { y: 0, giro: 0, tampa: 0, tampaGiro: 0 });
    if (antigo !== sabor) o.pintar(sabor);
    cenaFoto.add(o.grupo);
    o.grupo.position.set(0, -.12, 0); o.grupo.scale.setScalar(1.1); o.grupo.rotation.x = 0; o.giro.rotation.y = -.22; o.grupo.visible = true; o.desmontar(0);
    camFoto.lookAt(0, 0, 0);
    renderer.setPixelRatio(1); renderer.setSize(574, 700, false);
    renderer.render(cenaFoto, camFoto);
    fotos[chave] = renderer.domElement.toDataURL('image/png');
    // devolve tudo para o lugar
    mundo.add(o.grupo); Object.assign(o.pulo, guardadoPulo);
    o.grupo.position.copy(pos); o.grupo.scale.setScalar(esc); o.grupo.rotation.x = rx; o.giro.rotation.y = ry; o.grupo.visible = vis;
    if (antigo !== sabor) o.pintar(antigo);
    redimensionar(); renderer.render(mundo, camera);
    return fotos[chave];
  }

  redimensionar();
  addEventListener('resize', () => { redimensionar(); ajustarPalavra(); });
  new ResizeObserver(medirSecoes).observe(document.body);   // mede de novo se a página mudar de altura
  requestAnimationFrame(quadro);

  // Prepara os outros sabores aos poucos, para a primeira troca não dar uma travadinha
  const fila = [...new Set(PRODUTOS.flatMap(p => p.sabores.map(s => s.ingrediente)))];
  (function preparar() {
    const nome = fila.shift(); if (!nome) return;
    variacoes(nome).forEach(o => {
      renderer.compile(o, camera, mundo);
      o.traverse(m => [m.material].flat().forEach(k => k && ['map', 'normalMap', 'emissiveMap', 'roughnessMap'].forEach(c => k[c] && renderer.initTexture(k[c]))));
    });
    setTimeout(preparar, 350);
  })();

  return {
    explodirSabor, foto,
    girarCarrossel(passo) { carrossel.alvo += passo; },
    arrastar(quanto) { carrossel.arraste = limitar(quanto, -1, 1); }
  };
}


/* ==========================================================================
   8. INÍCIO
   ========================================================================== */
async function iniciar() {
  $$('[data-marca]').forEach(el => { el.textContent = CONFIG.marca; });
  desenharPalco();
  desenharCards();
  ligarPalco();
  ligarSacola();
  ligarEntrega();
  atualizarSacola();
  animarCards();

  // Espera a fonte chegar (no máximo 2,5 s) para o rótulo sair com a letra certa
  await Promise.race([
    Promise.all(['italic 900 40px Saira', '800 40px Saira', '600 40px Saira'].map(f => document.fonts.load(f))).catch(() => {}),
    new Promise(r => setTimeout(r, 2500))
  ]);
  ajustarPalavra();

  // Se o aparelho não tiver 3D, o resto da página continua funcionando
  try {
    if (!window.THREE || !window.gsap) throw new Error('As bibliotecas 3D não carregaram. Verifique a internet.');
    cena = criarCena();
    $$('[data-foto]').forEach(img => { img.src = cena.foto(+img.dataset.foto, 0); img.hidden = false; });
    window.ScrollTrigger?.refresh();
    setTimeout(() => cena.explodirSabor(), 500);
  } catch (erro) {
    console.warn('Cena 3D desligada:', erro);
  }
}
iniciar();
