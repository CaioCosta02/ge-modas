// =====================================================================
//  GÊ MODAS — o que você edita no dia a dia fica aqui em cima
// =====================================================================

// Número do WhatsApp: só números, com 55 + DDD + número. Ex.: "5511912345678"
const WHATSAPP = "551111965598087";

// Categorias do menu e dos filtros, nesta ordem.
// Categorias sem peças aparecem como "Em breve".
const categorias = ["Conjuntos", "Calças", "Tops", "Shorts", "Macacões"];

// Lista de produtos. Para adicionar um novo, copie um item e mude os dados.
// - categoria: um dos nomes da lista acima (se for um nome novo, ele entra no menu sozinho)
// - foto: caminho do arquivo dentro da pasta imagens
// - mensagem (opcional): texto próprio para o WhatsApp
const produtos = [
  {
    nome: "Conjunto Caveira Neon",
    preco: 65,
    categoria: "Conjuntos",
    foto: "imagens/WhatsApp Image 2026-11-30 at 15.38.13 (1).jpeg",
  },
  {
    nome: "Conjunto Fogos Rosa",
    preco: 65,
    categoria: "Conjuntos",
    foto: "imagens/WhatsApp Image 2026-11-30 at 15.38.13 (2).jpeg",
  },
  {
    nome: "Conjunto Geométrico 80s",
    preco: 65,
    categoria: "Conjuntos",
    foto: "imagens/WhatsApp Image 2026-11-30 at 15.38.13 (3).jpeg",
  },
  {
    nome: "Conjunto Grafite Neon",
    preco: 65,
    categoria: "Conjuntos",
    foto: "imagens/WhatsApp Image 2026-11-30 at 15.38.13 (4).jpeg",
  },
  {
    nome: "Calça Legging",
    preco: 40,
    categoria: "Calças",
    foto: "imagens/WhatsApp Image 2026-11-30 at 15.38.13.jpeg",
    mensagem: "Olá! Quero a Calça Legging (R$ 40,00). Quais estampas estão disponíveis?",
  },
];

// =====================================================================
//  Daqui para baixo não precisa mexer
// =====================================================================

const TODOS = "Todos";
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const telaGrande = window.matchMedia("(min-width: 1024px)");
let filtroAtual = TODOS;

const ICONE_WHATS =
  '<svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.3.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.4 10.4 0 0 1-1.6-5.5C5.3 9.8 10.1 5.2 16 5.2s10.6 4.7 10.6 10.5S21.9 26.2 16 26.2zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5v-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.5 4.9 2.7 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';

// ---------- utilidades ----------

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function linkWhatsApp(mensagem) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

function formatarTelefone(numero) {
  const d = numero.replace(/\D/g, "").replace(/^55/, "");
  if (d.length === 11) return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  if (d.length === 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
  return "Fale com a gente";
}

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

// Categorias fixas + qualquer categoria nova que apareça nos produtos
function listaCategorias() {
  const lista = categorias.slice();
  produtos.forEach(function (p) {
    if (p.categoria && lista.indexOf(p.categoria) === -1) lista.push(p.categoria);
  });
  return lista;
}

function produtosDa(categoria) {
  if (categoria === TODOS) return produtos;
  return produtos.filter(function (p) {
    return p.categoria === categoria;
  });
}

function textoPecas(n) {
  if (n === 0) return "Em breve";
  return n === 1 ? "1 peça" : n + " peças";
}

function mensagemDe(produto) {
  return (
    produto.mensagem ||
    "Olá! Tenho interesse no " + produto.nome + " (" + formatarPreco(produto.preco) + "). Ainda tem disponível?"
  );
}

function botaoWhats(produto) {
  const a = criar("a", "btn-whats");
  a.href = linkWhatsApp(mensagemDe(produto));
  a.target = "_blank";
  a.rel = "noopener";
  a.innerHTML = ICONE_WHATS + "<span>Pedir no WhatsApp</span>";
  a.setAttribute("aria-label", "Pedir " + produto.nome + " no WhatsApp");
  return a;
}

// ---------- cards ----------

function criarCard(produto) {
  const card = criar("article", "card");

  const foto = criar("div", "card-foto");
  const img = criar("img");
  img.src = encodeURI(produto.foto);
  img.alt = produto.nome;
  img.loading = "lazy";
  const overlay = criar("div", "card-overlay");
  overlay.appendChild(botaoWhats(produto));
  foto.append(img, overlay);

  const info = criar("div", "card-info");
  info.append(
    criar("h3", "card-nome", produto.nome),
    criar("p", "card-preco", formatarPreco(produto.preco)),
    botaoWhats(produto)
  );

  card.append(foto, info);
  return card;
}

// Animação ao rolar: cada card sobe e aparece quando entra na tela
const observador =
  !reduzMovimento && "IntersectionObserver" in window
    ? new IntersectionObserver(
        function (entradas) {
          let ordem = 0;
          entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;
            entrada.target.style.setProperty("--atraso", ordem * 80 + "ms");
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
            ordem++;
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      )
    : null;

function renderizarGrade() {
  const grade = document.getElementById("produtos");
  const vazio = document.getElementById("vazio");
  const lista = produtosDa(filtroAtual);

  if (observador) observador.disconnect();
  grade.replaceChildren();

  lista.forEach(function (produto) {
    const card = criarCard(produto);
    if (observador) {
      card.classList.add("revelar");
      observador.observe(card);
    }
    grade.appendChild(card);
  });

  grade.hidden = lista.length === 0;
  vazio.hidden = lista.length !== 0;
  document.getElementById("vazio-categoria").textContent = filtroAtual;

  const n = lista.length;
  document.getElementById("contagem").textContent =
    n === 0 ? "Em breve" : n === 1 ? "1 item" : n + " itens";
}

// ---------- filtros e seleção de categoria ----------

function montarFiltros() {
  const caixa = document.getElementById("filtros");
  [TODOS].concat(listaCategorias()).forEach(function (cat) {
    const b = criar("button", "filtro", cat);
    b.type = "button";
    b.dataset.cat = cat;
    b.addEventListener("click", function () {
      selecionarCategoria(cat, false);
    });
    caixa.appendChild(b);
  });
}

function marcarAtivos() {
  document.querySelectorAll("[data-cat]").forEach(function (el) {
    const ativo = el.dataset.cat === filtroAtual;
    el.classList.toggle("ativo", ativo);
    if (el.classList.contains("filtro")) el.setAttribute("aria-pressed", ativo);
  });
}

function rolarParaColecao() {
  const ancora = document.getElementById("colecao");
  const compacto = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--cab-compacto"), 10) || 56;
  const alturaAtual = document.querySelector(".cab-inner").offsetHeight;
  let topo = ancora.getBoundingClientRect().top + window.scrollY - compacto;
  // Se o cabeçalho ainda vai encolher no caminho, a coleção sobe junto: desconta a diferença
  if (!document.body.classList.contains("rolou") && topo > 80) topo -= alturaAtual - compacto;
  window.scrollTo({ top: Math.max(0, topo), behavior: reduzMovimento ? "auto" : "smooth" });
}

function selecionarCategoria(cat, rolar) {
  filtroAtual = cat;
  renderizarGrade();
  marcarAtivos();
  // No celular os filtros rolam para o lado: garante que o ativo fique à vista
  const caixa = document.getElementById("filtros");
  const filtro = caixa.querySelector('.filtro[data-cat="' + cat + '"]');
  if (filtro) {
    const esquerda = filtro.offsetLeft;
    if (esquerda < caixa.scrollLeft || esquerda + filtro.offsetWidth > caixa.scrollLeft + caixa.clientWidth) {
      caixa.scrollLeft = esquerda - 16;
    }
  }
  if (rolar) rolarParaColecao();
}

// ---------- menu do computador com painel ----------

const painel = { el: null, timer: null };

function linkCategoria(cat, classe) {
  const a = criar("a", classe);
  a.href = "#colecao";
  a.dataset.cat = cat;
  a.addEventListener("click", function (e) {
    e.preventDefault();
    fecharPainel();
    fecharGaveta(false);
    selecionarCategoria(cat, true);
  });
  return a;
}

function montarMenuComputador() {
  const ul = document.getElementById("menu-categorias");
  const lista = document.getElementById("painel-lista");

  listaCategorias().forEach(function (cat) {
    const li = criar("li");
    const a = linkCategoria(cat, "menu-link");
    a.textContent = cat;
    a.setAttribute("aria-haspopup", "true");
    a.setAttribute("aria-expanded", "false");
    a.setAttribute("aria-controls", "painel");
    a.addEventListener("mouseenter", function () {
      abrirPainel(cat);
    });
    a.addEventListener("focus", function () {
      abrirPainel(cat);
    });
    li.appendChild(a);
    ul.appendChild(li);

    const item = criar("li");
    const link = linkCategoria(cat, "painel-cat");
    link.append(criar("span", "painel-cat-nome", cat), criar("small", "painel-cat-qtd", textoPecas(produtosDa(cat).length)));
    link.addEventListener("mouseenter", function () {
      mostrarNoPainel(cat);
    });
    link.addEventListener("focus", function () {
      mostrarNoPainel(cat);
    });
    item.appendChild(link);
    lista.appendChild(item);
  });

  painel.el = document.getElementById("painel");
  const nav = document.querySelector(".menu-desk");
  [nav, painel.el].forEach(function (area) {
    area.addEventListener("mouseenter", cancelarFechamento);
    area.addEventListener("mouseleave", agendarFechamento);
    area.addEventListener("focusout", function () {
      setTimeout(function () {
        const foco = document.activeElement;
        if (!nav.contains(foco) && !painel.el.contains(foco)) fecharPainel();
      }, 0);
    });
  });
}

function mostrarNoPainel(cat) {
  document.querySelectorAll(".painel-cat").forEach(function (el) {
    el.classList.toggle("em-foco", el.dataset.cat === cat);
  });

  const destaque = document.getElementById("painel-destaque");
  destaque.replaceChildren();
  const pecas = produtosDa(cat);

  const topo = criar("div", "painel-destaque-topo");
  topo.appendChild(criar("p", "painel-titulo", cat));

  if (pecas.length === 0) {
    destaque.appendChild(topo);
    const vazio = criar("div", "painel-vazio");
    const link = criar("a", "link-destaque", "Fale com a gente no WhatsApp");
    link.href = linkWhatsApp("Olá! Vocês vão ter " + cat.toLowerCase() + "? Quero saber quando chegarem.");
    link.target = "_blank";
    link.rel = "noopener";
    vazio.append(criar("p", "painel-vazio-titulo", "Em breve"), criar("p", null, "Novidades chegando."), link);
    destaque.appendChild(vazio);
    return;
  }

  const verTodos = linkCategoria(cat, "link-destaque");
  verTodos.textContent = "Ver " + textoPecas(pecas.length) + " →";
  topo.appendChild(verTodos);
  destaque.appendChild(topo);

  const fotos = criar("div", "painel-fotos");
  pecas.slice(0, 3).forEach(function (p) {
    const a = linkCategoria(cat, "painel-peca");
    a.removeAttribute("data-cat");
    const img = criar("img");
    img.src = encodeURI(p.foto);
    img.alt = "";
    img.loading = "lazy";
    a.append(img, criar("span", "painel-peca-nome", p.nome), criar("span", "painel-peca-preco", formatarPreco(p.preco)));
    fotos.appendChild(a);
  });
  destaque.appendChild(fotos);
}

function abrirPainel(cat) {
  if (!telaGrande.matches) return;
  cancelarFechamento();
  mostrarNoPainel(cat);
  painel.el.classList.add("aberto");
  document.querySelectorAll(".menu-link").forEach(function (a) {
    const atual = a.dataset.cat === cat;
    a.classList.toggle("em-foco", atual);
    a.setAttribute("aria-expanded", atual);
  });
}

function fecharPainel() {
  cancelarFechamento();
  if (!painel.el) return;
  painel.el.classList.remove("aberto");
  document.querySelectorAll(".menu-link").forEach(function (a) {
    a.classList.remove("em-foco");
    a.setAttribute("aria-expanded", "false");
  });
}

function agendarFechamento() {
  cancelarFechamento();
  painel.timer = setTimeout(fecharPainel, 180);
}

function cancelarFechamento() {
  clearTimeout(painel.timer);
}

// ---------- menu do celular (gaveta) ----------

function montarGaveta() {
  const ul = document.getElementById("gaveta-lista");
  listaCategorias().forEach(function (cat) {
    const li = criar("li");
    const a = linkCategoria(cat, "gaveta-link");
    a.append(criar("span", "gaveta-nome", cat), criar("small", "gaveta-qtd", textoPecas(produtosDa(cat).length)));
    li.appendChild(a);
    ul.appendChild(li);
  });

  document.getElementById("btn-menu").addEventListener("click", abrirGaveta);
  document.getElementById("gaveta-fechar").addEventListener("click", function () {
    fecharGaveta(true);
  });
  document.getElementById("veu").addEventListener("click", function () {
    fecharGaveta(true);
  });
  telaGrande.addEventListener("change", function () {
    fecharGaveta(false);
    fecharPainel();
  });
}

function abrirGaveta() {
  document.body.classList.add("gaveta-aberta");
  document.getElementById("btn-menu").setAttribute("aria-expanded", "true");
  const gaveta = document.getElementById("gaveta");
  gaveta.setAttribute("aria-hidden", "false");
  const primeiro = gaveta.querySelector("a, button");
  if (primeiro) setTimeout(function () { primeiro.focus(); }, 50);
}

function fecharGaveta(devolverFoco) {
  if (!document.body.classList.contains("gaveta-aberta")) return;
  document.body.classList.remove("gaveta-aberta");
  const botao = document.getElementById("btn-menu");
  botao.setAttribute("aria-expanded", "false");
  document.getElementById("gaveta").setAttribute("aria-hidden", "true");
  if (devolverFoco) botao.focus();
}

// ---------- rolagem: cabeçalho que encolhe e botão de voltar ao topo ----------

function configurarRolagem() {
  const botaoTopo = document.getElementById("btn-topo");
  let compacto = false;
  let agendado = false;

  function atualizar() {
    agendado = false;
    const y = window.scrollY;
    // Duas marcas diferentes evitam que o cabeçalho fique piscando perto do limite
    if (!compacto && y > 80) {
      compacto = true;
      document.body.classList.add("rolou");
      fecharPainel();
    } else if (compacto && y < 20) {
      compacto = false;
      document.body.classList.remove("rolou");
    }
    botaoTopo.classList.toggle("visivel", y > window.innerHeight * 0.8);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!agendado) {
        agendado = true;
        requestAnimationFrame(atualizar);
      }
    },
    { passive: true }
  );
  atualizar();

  function voltarAoTopo(e) {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduzMovimento ? "auto" : "smooth" });
  }
  botaoTopo.addEventListener("click", voltarAoTopo);
  document.querySelector(".marca").addEventListener("click", voltarAoTopo);
}

// ---------- início ----------

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-whats-geral]").forEach(function (link) {
    link.href = linkWhatsApp("Olá! Vim pelo site da Gê Modas e gostaria de ver as peças disponíveis.");
  });
  document.getElementById("telefone").textContent = formatarTelefone(WHATSAPP);
  document.getElementById("ano").textContent = new Date().getFullYear();

  montarFiltros();
  montarMenuComputador();
  montarGaveta();
  selecionarCategoria(TODOS, false);
  configurarRolagem();

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      fecharPainel();
      fecharGaveta(true);
    }
  });
});
