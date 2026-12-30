const SUPABASE_URL = "https://mymtkjwctgmyeqimgpcp.supabase.co";
const SUPABASE_KEY = "sb_publishable_JFHVHHedFmETcOrSpZowqA_JTx4KvGT";

// ===== ESPERA (GIF do astronauta) =====
var GIF_ESPERA = "espera.gif"; // se mover o arquivo, mude aqui e no index.html
var pendentes = 0, relogioEspera = null, avisoEspera = null;
function espera(texto, classe = "") {
  const caixa = Object.assign(document.createElement("div"), { className: `espera ${classe}` });
  caixa.setAttribute("role", "status");
  const gif = Object.assign(document.createElement("img"), { className: "gif-espera", src: GIF_ESPERA, alt: "" });
  caixa.append(gif, Object.assign(document.createElement("span"), { textContent: texto }));
  return caixa;
}
// mostra o GIF enquanto a lista ainda não tem conteúdo; o resultado o substitui
function aguardar(seletor, texto = "Carregando...") {
  const alvo = document.querySelector(seletor);
  if (alvo && !alvo.children.length) alvo.replaceChildren(espera(texto));
}
// aviso flutuante para qualquer consulta que demore mais de 0,6 s (não bloqueia cliques)
async function buscarComAviso(url, opcoes) {
  if (++pendentes === 1) relogioEspera = setTimeout(() => {
    avisoEspera ||= espera("Processando...", "flutuante");
    // janelas abertas ficam por cima da página, então o aviso entra nelas
    ([...document.querySelectorAll("dialog[open]")].pop() || document.body).append(avisoEspera);
  }, 600);
  try {
    return await buscarComLog(url, opcoes);
  } finally {
    if (--pendentes === 0) {
      clearTimeout(relogioEspera);
      avisoEspera?.remove();
    }
  }
}

async function buscarComLog(url, opcoes) {
  const resposta = await fetch(url, opcoes);
  if (!resposta.ok) {
    const caminho = new URL(url.url || url).pathname;
    resposta.clone().text().then((texto) => console.error("Supabase", resposta.status, caminho, texto));
  }
  return resposta;
}
const db = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { global: { fetch: buscarComAviso } })
  : null;

console.info("Veltrix: versão 27 (gestão)");

const AVISO = "Domínio e hospedagem são orçados à parte. Pagamento: 50% na entrada e 50% na entrega. O vendedor alinha os detalhes e envia o Pix no atendimento.";
const RAPIDO = "Em média, poucos dias", COMBINAR = "Sob consulta, definido no orçamento";
const B = "Básicos", M = "Médios / Sites", A = "Avançados / Sistemas";
const item = (id, slug, nome, categoria, preco, paraQuem, proposta, como, entrega, aumenta, destaque = false) =>
  ({ id, slug, nome, categoria, preco, paraQuem, proposta, como, entrega, aumenta, destaque, prazo: categoria === B ? RAPIDO : COMBINAR });

const produtos = [
  item(1, "links-bio", "Página de links para a bio", B, 50, "Autônomos e criadores.", "Todos os seus links em uma só página.", "A pessoa toca no link do seu perfil e escolhe para onde ir.", "Página com seus botões, foto e cores.", "Visual exclusivo, animações e muitas seções."),
  item(2, "cartao-digital", "Cartão digital / QR Code", B, 60, "Profissionais e vendedores.", "Seus contatos abertos ao escanear um código.", "O cliente escaneia o código e vê seus contatos.", "Cartão online e o QR Code para imprimir.", "Vários profissionais, galeria de fotos ou arte especial."),
  item(3, "cardapio-whatsapp", "Cardápio ou catálogo online", B, 300, "Lanchonetes, pizzarias e lojas.", "Lista de produtos com pedido no WhatsApp.", "O cliente escolhe os produtos e envia o pedido no WhatsApp.", "Montagem das categorias, produtos e botão de pedido.", "Muitos produtos, adicionais, taxas de entrega e apresentação em Stories.", true),
  item(4, "landing-page", "Landing page de conversão", M, 350, "Quem divulga um produto ou serviço.", "Uma página focada em apresentar e vender.", "Uma página leva o visitante até o botão de contato.", "Seções de apresentação, benefícios e chamada para ação.", "Textos, animações, formulários e integrações.", true),
  item(5, "site-institucional", "Site institucional completo", M, 800, "Negócios que querem passar confiança.", "Várias páginas: sobre, serviços, fotos e contato.", "O visitante navega por páginas sobre o seu negócio.", "Páginas de início, sobre, serviços e contato.", "Mais páginas, blog ou área para você editar o conteúdo."),
  item(6, "catalogo-interativo", "Catálogo interativo", M, null, "Lojas com muitos produtos.", "Catálogo com busca, categorias e filtros.", "O cliente busca e filtra até achar o produto.", "Catálogo com categorias, busca e filtros.", "Grande volume de itens, variações e painel de edição."),
  item(7, "garcom-cozinha", "Pedidos Garçom → Cozinha", A, 1200, "Restaurantes e lanchonetes.", "Pedido em tempo real no tablet ou TV.", "O garçom lança o pedido e ele aparece na tela da cozinha.", "Telas do garçom e da cozinha, com item em falta.", "Muitas telas, impressora e funcionamento sem internet.", true),
  item(8, "gestao-completa", "Gestão completa", A, 2500, "Comércios que querem controlar tudo.", "Pedidos, caixa, estoque e desempenho por garçom e mesa.", "Pedidos, caixa e estoque ficam ligados em um só sistema.", "Pedidos, caixa, estoque e desempenho por garçom e mesa.", "Vários usuários, relatórios próprios e integrações."),
  item(9, "agendamento", "Sistema de agendamento", A, null, "Salões, clínicas e prestadores.", "Clientes escolhem dia e horário online.", "O cliente escolhe um horário livre e você recebe a reserva.", "Tela de horários e painel com os agendamentos.", "Vários profissionais, lembretes e pagamento online."),
  item(10, "ordem-servico", "Ordem de serviço (OS)", A, null, "Oficinas e assistências técnicas.", "Registro e acompanhamento de cada serviço.", "Cada serviço é registrado e acompanhado até a entrega.", "Cadastro de clientes, abertura e status das OS.", "Peças, fotos, relatórios e vários usuários."),
  item(11, "sob-medida", "Ferramentas sob medida", A, null, "Quem tem uma necessidade própria.", "Uma solução para o seu processo.", "Entendo seu processo e transformo em uma ferramenta.", "Levantamento da necessidade e a primeira versão.", "Integrações, automações e regras complexas.")
];

const CATEGORIAS = [B, M, A];
const HERO_TODOS_ID = 4;
const DESTAQUE_POR_CATEGORIA = {
  [B]: 3,
  [M]: 4,
  [A]: 7
};
const CHAVE = "cosmic_orcamento_v1";
const IMAGENS_PRONTAS = [];

const $ = (s) => document.querySelector(s);
const dinheiro = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const porId = (id) => produtos.find((p) => p.id === Number(id));
const valor = (p) => (p.preco === null ? "Sob consulta" : p.id === 1 ? dinheiro(p.preco) : `A partir de ${dinheiro(p.preco)}`);

function placeholderCapa(titulo, subtitulo) {
  return `
    <div class="placeholder-cosmo" aria-hidden="true">
      <span class="orbita">✦</span>
      <strong>${titulo}</strong>
      <small>${subtitulo}</small>
    </div>`;
}

const arte = (p) => `
  <div class="capa">
    ${IMAGENS_PRONTAS.includes(p.slug)
      ? `<img src="img/catalogo/${p.slug}.webp" alt="Exemplo de ${p.nome}" loading="lazy">`
      : placeholderCapa(p.categoria.split(" / ")[0], "Imagem em breve")}
  </div>`;

document.addEventListener("error", (e) => {
  if (e.target.tagName !== "IMG") return;
  if (e.target.classList.contains("gif-espera")) return e.target.remove();
  if (e.target.classList.contains("logo-img")) {
    e.target.remove();
    return;
  }
  if (e.target.closest(".capa")) {
    e.target.replaceWith(Object.assign(document.createElement("div"), {
      className: "placeholder-cosmo",
      innerHTML: '<span class="orbita">✦</span><strong>Imagem em breve</strong><small>Visual cósmico</small>'
    }));
  }
}, true);

// ===== LISTA DE ORÇAMENTO =====
let carrinho = carregar();
function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE)) || {};
    return Object.fromEntries(Object.entries(salvo).filter(([id, q]) => porId(id) && Number.isInteger(q) && q > 0));
  } catch { return {}; }
}
function alterar(id, delta) {
  carrinho[id] = (carrinho[id] || 0) + delta;
  if (carrinho[id] <= 0) delete carrinho[id];
  try { localStorage.setItem(CHAVE, JSON.stringify(carrinho)); } catch {}
  desenharCarrinho();
}
const itensDoCarrinho = () => Object.entries(carrinho).map(([id, qtd]) => ({ ...porId(id), qtd }));
const totalCarrinho = () => itensDoCarrinho().reduce((s, i) => s + (i.preco || 0) * i.qtd, 0);
function resumoValores() {
  const t = totalCarrinho();
  const consulta = itensDoCarrinho().some((i) => i.preco === null);
  if (!t) return consulta ? "Valor sob consulta" : dinheiro(0);
  return `A partir de ${dinheiro(t)}${consulta ? " + itens sob consulta" : ""} (entrada de ${dinheiro(t / 2)} e ${dinheiro(t / 2)} na entrega)`;
}
function desenharCarrinho() {
  const itens = itensDoCarrinho();
  $("#contador").textContent = itens.reduce((s, i) => s + i.qtd, 0);
  $("#abrirCarrinho").setAttribute("aria-label", `Carrinho: ${$("#contador").textContent} itens`);
  $("#itens").innerHTML = itens.map((i) => `
    <li>
      <div class="linha"><span>${i.nome}</span><strong class="preco">${valor(i)}</strong></div>
      <div class="linha">
        <div>
          <button class="btn secundario" data-menos="${i.id}" aria-label="Diminuir">−</button> ${i.qtd}
          <button class="btn secundario" data-add="${i.id}" aria-label="Aumentar">+</button>
        </div>
        <button class="btn secundario" data-remover="${i.id}">Remover</button>
      </div>
    </li>`).join("") || "<li>Seu carrinho está vazio. Escolha um serviço no catálogo.</li>";
  $("#total").textContent = resumoValores();
  $("#finalizar").disabled = !itens.length;
}

// ===== APARECER E REAPARECER AO ROLAR (SUBINDO E DESCENDO) =====
const observador = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((itens) => itens.forEach((i) => {
      if (i.isIntersecting) {
        i.target.classList.add("visivel");
      } else {
        i.target.classList.remove("visivel");
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -24px 0px" })
  : null;

function observar() {
  if (!observador) return;
  document.querySelectorAll(".surge").forEach((e) => {
    if (!e.dataset.observado) {
      e.dataset.observado = "1";
      e.classList.add("oculto");
      observador.observe(e);
    }
  });
}

// ===== MASCOTE =====
const MIDIA = { historia: GIF_ESPERA, fluxo: GIF_ESPERA };
document.querySelectorAll("[data-midia]").forEach((slot) => {
  const caminho = MIDIA[slot.dataset.midia];
  if (caminho) slot.innerHTML = `<img src="${caminho}" alt="Mascote astronauta da Veltrix" loading="lazy">`;
});

// ===== NAVEGAÇÃO ENTRE PÁGINA INICIAL E CATÁLOGO =====
let modoVisao = "inicio";

function aplicarVisaoLoja() {
  const noCatalogo = modoVisao === "catalogo";
  if ($("#inicioVitrine")) $("#inicioVitrine").hidden = noCatalogo;
  if ($("#catalogoVisao")) $("#catalogoVisao").hidden = !noCatalogo;
}

function abrirCatalogo(nivel = "Todos") {
  $("#menu")?.close();
  irParaLoja();
  modoVisao = "catalogo";
  filtro = CATEGORIAS.includes(nivel) || nivel === "Todos" ? nivel : "Todos";
  if ($("#busca")) $("#busca").value = "";
  aplicarVisaoLoja();
  desenharHero();
  desenharFileiras("");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function voltarInicio(ancoraId = null) {
  $("#menu")?.close();
  irParaLoja();
  modoVisao = "inicio";
  aplicarVisaoLoja();
  observar();
  requestAnimationFrame(() => {
    if (ancoraId) {
      const alvo = document.getElementById(ancoraId);
      alvo?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// ===== CATÁLOGO (DESTAQUE DINÂMICO + BUSCA/FILTROS ABAIXO + TRILHAS) =====
let filtro = "Todos";

function produtoDestaqueAtual() {
  if (filtro !== "Todos" && DESTAQUE_POR_CATEGORIA[filtro]) {
    return porId(DESTAQUE_POR_CATEGORIA[filtro]) || produtos.find((p) => p.categoria === filtro) || porId(HERO_TODOS_ID);
  }
  return porId(HERO_TODOS_ID) || produtos[0];
}

function desenharHero() {
  const p = produtoDestaqueAtual();
  const rotulo = filtro === "Todos"
    ? "✦ Destaque da Veltrix"
    : `✦ Destaque em ${filtro}`;
  $("#hero").innerHTML = `
    <div class="hero-texto">
      <span class="etiqueta-cosmo">${rotulo}</span>
      <h1>${p.nome}</h1>
      <p>${p.proposta}</p>
      <p class="preco">${valor(p)}</p>
      <div class="acoes">
        <button class="btn" data-add="${p.id}">Adicionar ao carrinho</button>
        <button class="btn secundario" data-ver="${p.id}">Ver detalhes</button>
      </div>
    </div>
    <div class="hero-arte">${arte(p)}</div>`;
  $("#hero").hidden = false;
}

function desenharFileiras(termo = $("#busca").value) {
  const limpar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const busca = limpar(termo.trim());
  const html = CATEGORIAS.map((cat, n) => {
    if (filtro !== "Todos" && filtro !== cat) return "";
    const lista = produtos.filter((p) => p.categoria === cat &&
      limpar(`${p.nome} ${p.paraQuem} ${p.proposta}`).includes(busca));
    if (!lista.length) return "";
    return `
      <section class="fileira" id="sec-${n}">
        <h2 class="surge">${cat}</h2>
        <div class="trilho-wrap">
          <button type="button" class="seta esq" data-rolar="-1" aria-label="Rolar ${cat} para a esquerda">‹</button>
          <div class="trilho">
            ${lista.map((p) => `
              <button type="button" class="card surge" data-ver="${p.id}">
                ${arte(p)}
                <h3>${p.nome}</h3>
                <p>${p.proposta}</p>
                <span class="preco">${valor(p)}</span>
                <span class="abrir">Ver detalhes ›</span>
              </button>`).join("")}
          </div>
          <button type="button" class="seta dir" data-rolar="1" aria-label="Rolar ${cat} para a direita">›</button>
        </div>
      </section>`;
  }).join("");
  $("#fileiras").innerHTML = html;
  $("#vazio").hidden = html !== "";
  observar();
  desenharHero();
  $("#filtros").innerHTML = ["Todos", B, M, A].map((f) => `<button type="button" data-nivel="${f}" aria-pressed="${f === filtro}">${f}</button>`).join("");
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-nivel]");
  if (!b) return;
  filtro = b.dataset.nivel;
  desenharFileiras();
});

function verDetalhes(id) {
  const p = porId(id);
  const campos = [
    ["Recomendado para", p.paraQuem],
    ["Proposta", p.proposta],
    ["Como funciona", p.como],
    ["O que é entregue", p.entrega],
    ["O que aumenta o valor", p.aumenta],
    ["Prazo estimado", p.prazo]
  ];
  $("#detalhes").innerHTML = `
    <div class="linha"><h2>${p.nome}</h2><button type="button" class="btn secundario" data-fechar aria-label="Fechar">✕</button></div>
    ${arte(p)}
    <p class="preco">${valor(p)}</p>
    ${campos.map(([t, v]) => `<h3>${t}</h3><p class="info">${v}</p>`).join("")}
    <p class="aviso">${AVISO}</p>
    <button type="button" class="btn" data-add="${p.id}" data-fechar>Adicionar ao carrinho</button>`;
  $("#detalhes").showModal();
}

// ===== PEDIDO DE ORÇAMENTO =====
async function finalizar() {
  const itens = itensDoCarrinho();
  if (!itens.length) return;
  if (!(await getUsuarioAtual())) return exigirLogin();
  const texto = [...itens.map((i) => `${i.qtd}x ${i.nome}: ${valor(i)}`), `Total: ${resumoValores()}`].join("\n");
  $("#resumo").innerHTML = `
    <h2>Resumo do orçamento</h2>
    <div class="ticket"><pre>${texto}</pre></div>
    <div class="campos"><textarea id="msgInicial" rows="3" maxlength="1000" placeholder="Mensagem inicial (opcional)" aria-label="Mensagem inicial"></textarea></div>
    <p class="aviso">${AVISO} Nenhum pagamento foi feito.</p>
    <p class="erro" role="alert"></p>
    <div class="acoes">
      <button type="button" class="btn" id="abrirTicket">Abrir ticket de atendimento</button>
      <button type="button" class="btn secundario" data-fechar>Fechar</button>
    </div>`;
  $("#carrinho").close();
  $("#resumo").showModal();
  $("#abrirTicket").onclick = async (e) => {
    const botao = e.target;
    botao.disabled = true;
    if (!(await getUsuarioAtual())) {
      $("#resumo").close();
      return exigirLogin();
    }
    const total = totalCarrinho();
    const { data, error } = await db.rpc("criar_ticket", {
      p_itens: itens.map((i) => ({ id: i.id, nome: i.nome, qtd: i.qtd, preco: i.preco })),
      p_total: total,
      p_consulta: itens.some((i) => i.preco === null),
      p_mensagem: $("#msgInicial").value
    });
    if (error) {
      console.error(`Erro ao criar ticket: ${error.code} - ${error.message}`);
      $("#resumo .erro").textContent = error.message;
      botao.disabled = false;
      return;
    }
    carrinho = {};
    try { localStorage.removeItem(CHAVE); } catch {}
    desenharCarrinho();
    $("#resumo").close();
    abrirChat(data.id);
  };
}

// ===== LOGIN OBRIGATÓRIO =====
const PENDENTE = "cosmic_voltar_orcamento";
function exigirLogin() {
  try { localStorage.setItem(PENDENTE, Date.now()); } catch {}
  $("#carrinho").close();
  formAuth.reset();
  definirModo(false);
  mensagem("Para pedir o orçamento, entre ou crie sua conta.");
  $("#conta").showModal();
}

async function retomarOrcamento() {
  let quando = 0;
  try { quando = Number(localStorage.getItem(PENDENTE)); } catch {}
  if (!quando || !(await getUsuarioAtual())) return;
  try { localStorage.removeItem(PENDENTE); } catch {}
  if (Date.now() - quando > 30 * 60000) return;
  $("#conta").close();
  finalizar();
}

// ===== ATENDIMENTO DO VENDEDOR =====
const formAtend = $("#formAtend");
formAtend.elements.servico.replaceChildren(...produtos.map((p) => new Option(`${p.categoria} · ${p.nome}`, p.id)));
function montarMensagem() {
  const p = porId(formAtend.elements.servico.value) || produtos[0];
  const total = Number(formAtend.elements.total.value) || 0;
  const pix = formAtend.elements.pix.value.trim();
  $("#guiaServico").textContent = `${p.paraQuem} ${valor(p)}.`;
  formAtend.elements.texto.value = [
    `Olá! Aqui é da Veltrix. Para o seu negócio, indico: ${p.nome}.`,
    p.proposta,
    total ? `Valor combinado: ${dinheiro(total)}. Entrada de ${dinheiro(total / 2)} e ${dinheiro(total / 2)} na entrega.` : `${valor(p)}. Pagamento 50% na entrada e 50% na entrega.`,
    "Domínio e hospedagem são orçados à parte.",
    pix ? `Pix para a entrada: ${pix}` : ""
  ].filter(Boolean).join("\n");
}
formAtend.oninput = (e) => { if (e.target.name !== "texto") montarMensagem(); };
formAtend.onsubmit = async (e) => {
  e.preventDefault();
  try { await navigator.clipboard.writeText(formAtend.elements.texto.value); $("#guiaServico").textContent = "Mensagem copiada."; }
  catch { formAtend.elements.texto.select(); }
};
montarMensagem();

// ===== AUTENTICAÇÃO =====
const REGRA_USUARIO = /^[A-Za-z_]{3,}$/;
try { ["minhaloja_usuarios", "minhaloja_sessao"].forEach((c) => localStorage.removeItem(c)); } catch {}

function exigirBanco() {
  if (!db) throw new Error("Sem conexão com o servidor. Verifique a internet e recarregue.");
}

async function registrarUsuario({ nome, nome_usuario, email, senha, contato_tipo, contato_valor }) {
  exigirBanco();
  const usuario = nome_usuario.trim();
  if (!nome.trim()) throw new Error("Informe seu nome.");
  if (!REGRA_USUARIO.test(usuario)) throw new Error("Nome de usuário: mínimo de 3 caracteres, apenas letras sem acento e _.");
  if (senha.length < 6) throw new Error("A senha precisa de pelo menos 6 caracteres.");

  const livre = await db.rpc("nome_usuario_disponivel", { nome: usuario });
  if (livre.error) throw livre.error;
  if (!livre.data) throw new Error("Esse nome de usuário já existe.");

  const { data, error } = await db.auth.signUp({
    email: email.trim(),
    password: senha,
    options: {
      data: { nome: nome.trim(), nome_usuario: usuario.toLowerCase(), contato_tipo, contato_valor },
      emailRedirectTo: location.protocol.startsWith("http") ? location.origin + location.pathname : undefined
    }
  });
  if (error) throw error;
  if (data.user && data.user.identities?.length === 0) throw new Error("Esse e-mail já tem conta. Use Entrar.");
  return Boolean(data.session);
}

async function fazerLogin(email, senha) {
  exigirBanco();
  const { error } = await db.auth.signInWithPassword({ email: email.trim(), password: senha });
  if (error) console.error(`Login falhou: ${error.status} ${error.code} - ${error.message}`);
  if (error) throw error;
}

async function sair() {
  if (db) await db.auth.signOut();
}

async function getUsuarioAtual() {
  if (!db) return null;
  const { data } = await db.auth.getSession();
  const user = data.session?.user;
  if (!user) return null;
  const perfil = await db.from("perfis").select("nome, nome_usuario").eq("user_id", user.id).maybeSingle();
  if (perfil.error) console.error(`Falha ao carregar o perfil: ${perfil.error.code} - ${perfil.error.message}`);
  const info = perfil.data || user.user_metadata || {};
  return { nome: info.nome || "Cliente", nome_usuario: info.nome_usuario || "", email: user.email };
}

function traduzirErro(erro) {
  const m = erro.message || "";
  if (/banned/i.test(m)) return "Esta conta está bloqueada.";
  if (/invalid login/i.test(m)) return "E-mail ou senha incorretos.";
  if (/not confirmed/i.test(m)) return "Confirme seu e-mail antes de entrar.";
  if (/not authorized/i.test(m)) return "O Supabase não pode enviar e-mail para este endereço (falta configurar o envio).";
  if (/rate limit/i.test(m)) return "Muitas tentativas. Aguarde e tente de novo.";
  if (/database error/i.test(m)) return "Não foi possível criar o perfil. Confira o nome de usuário.";
  return m || "Não deu certo. Tente de novo.";
}

async function atualizarBotaoConta() {
  const u = await getUsuarioAtual();
  $("#abrirConta").textContent = u ? "Configurações da conta" : "Entrar / Criar conta";
  $("#meusTickets").hidden = !u;
  mostrarAcesso(u ? await meuCargo() : null);
}

// ----- Entrar / Criar conta -----
const formAuth = $("#formAuth");
const deslizante = $("#botaoDeslizante");
let modoCadastro = false;
let comErro = false;
let enviando = false;

const camposDoModo = () => (modoCadastro ? ["nome", "nome_usuario", "email", "senha"] : ["email", "senha"]);
const tudoPreenchido = () => camposDoModo().every((n) => formAuth.elements[n].value.trim());

function ajustarBotao() {
  const centro = enviando || (tudoPreenchido() && !comErro);
  deslizante.classList.toggle("centro", centro);
  deslizante.textContent = enviando ? "Aguarde..." :
    centro ? (modoCadastro ? "Criar conta" : "Entrar") :
    (modoCadastro ? "‹ Entrar" : "Criar conta ›");
}

function mensagem(texto, ok = false) {
  $("#authMsg").textContent = texto;
  $("#authMsg").classList.toggle("ok", ok);
}

function definirModo(cadastro) {
  if (enviando) return;
  modoCadastro = cadastro;
  comErro = false;
  $("#conta").classList.toggle("cadastro", cadastro);
  $(".extras").inert = !cadastro;
  $("#authTitulo").textContent = cadastro ? "Criar conta" : "Entrar";
  formAuth.elements.senha.autocomplete = cadastro ? "new-password" : "current-password";
  mensagem("");
  ajustarBotao();
}

function mostrarErro(texto) {
  mensagem(texto);
  const trilho = $(".deslizante");
  trilho.classList.add("tremer");
  setTimeout(() => {
    trilho.classList.remove("tremer");
    comErro = true;
    ajustarBotao();
  }, 420);
}

formAuth.onsubmit = async (e) => {
  e.preventDefault();
  if (enviando) return;
  if (!tudoPreenchido()) return mostrarErro("Preencha todos os campos.");
  if (!formAuth.elements.email.validity.valid) return mostrarErro("E-mail inválido.");
  const d = Object.fromEntries(new FormData(formAuth));
  enviando = true;
  comErro = false;
  mensagem("");
  ajustarBotao();
  try {
    if (modoCadastro) {
      const logado = await registrarUsuario(d);
      enviando = false;
      formAuth.reset();
      if (logado) $("#conta").close();
      else {
        definirModo(false);
        mensagem("Conta criada. Confirme pelo link no seu e-mail e depois entre.", true);
      }
    } else {
      await fazerLogin(d.email, d.senha);
      enviando = false;
      formAuth.reset();
      $("#conta").close();
    }
    ajustarBotao();
    atualizarBotaoConta();
  } catch (erro) {
    enviando = false;
    mostrarErro(traduzirErro(erro));
  }
};
formAuth.oninput = () => { comErro = false; mensagem(""); ajustarBotao(); };
formAuth.onchange = ajustarBotao;
deslizante.onclick = () => {
  if (enviando) return;
  if (deslizante.classList.contains("centro")) formAuth.requestSubmit();
  else definirModo(!modoCadastro);
};
$(".deslizante").onclick = (e) => {
  if (e.target === e.currentTarget) definirModo(!modoCadastro);
};

// ----- Página de configurações -----
function passoExclusao(passo) {
  $("#pedirExclusao").hidden = passo !== 0;
  $("#passoConfirmar").hidden = passo !== 1;
  $("#passoSenha").hidden = passo !== 2;
  $("#passoSenha").reset();
  $("#passoSenha .erro").textContent = "";
}

const SISTEMAS = {
  vendedor: { nome: "Sistema Vendedor", abas: { fila: "Tickets", atendimento: "Atendimento" } },
  admin: { nome: "Sistema Admin", abas: { fila: "Tickets", historico: "Tickets já atendidos", equipe: "Vendedores" } },
  super_admin: { nome: "Sistema SA", abas: { promover: "Promover conta", avisos: "Notificações e convites", atendimento: "Atendimento", fila: "Tickets", historico: "Tickets já atendidos", financeiro: "Balanço Geral" } }
};

async function meuCargo() {
  if (!db) return null;
  const { data, error } = await db.rpc("meu_cargo");
  if (error) console.error(`Erro em meu_cargo: ${error.code} - ${error.message}`);
  return error ? null : data;
}

function mostrarAcesso(cargo) {
  document.querySelectorAll("[data-sistema]").forEach((b) => {
    b.hidden = !SISTEMAS[cargo];
    b.textContent = SISTEMAS[cargo]?.nome || "";
  });
}

let pedidoPagina = 0;
let souNox = false;
const rotaPrivada = (r) => ["#conta", "#sistema", "#tickets"].includes(r) || r.startsWith("#ticket-");
async function mostrarPagina() {
  const pedido = ++pedidoPagina;
  const rota = location.hash;
  const u = rotaPrivada(rota) ? await getUsuarioAtual() : null;
  const cargo = u ? await meuCargo() : null;
  if (pedido !== pedidoPagina) return;

  let tela = null;
  if (u) tela = rota === "#tickets" ? "paginaMeus" : rota.startsWith("#ticket-") ? "paginaChat" :
    rota === "#sistema" && SISTEMAS[cargo] ? "paginaSistema" : "paginaConta";
  $("main").hidden = Boolean(tela);
  if (!tela) aplicarVisaoLoja();
  ["paginaConta", "paginaSistema", "paginaMeus", "paginaChat"].forEach((id) => ($(`#${id}`).hidden = id !== tela));
  document.body.classList.toggle("fora", Boolean(tela));
  chatAtual = tela === "paginaChat" ? rota.slice("#ticket-".length) : null;
  souNox = cargo === "super_admin" && (await db.rpc("sou_nox")).data === true;
  if (pedido !== pedidoPagina) return;
  if (u) mostrarAcesso(cargo);
  chatCargo = cargo;
  if (tela === "paginaSistema") abrirSistema(cargo);
  if (tela === "paginaMeus") listarMeus();
  if (tela === "paginaChat") {
    chatAssinatura = "";
    $("#chatMsgs").replaceChildren(espera("Carregando conversa..."));
    $("#chatEspera").hidden = true;
    $("#chatTitulo").textContent = "Carregando...";
    $("#chatInfo").textContent = $("#chatAviso").textContent = "";
    $("#formChat").hidden = $("#chatEncerrar").hidden = true;
    atualizarChat();
  }
  if (tela === "paginaConta") {
    $("#pNome").textContent = u.nome;
    $("#pUsuario").textContent = u.nome_usuario ? `@${u.nome_usuario}` : "-";
    $("#pEmail").textContent = u.email;
    const semCargo = !CARGOS[cargo] || cargo === "cliente";
    $("#pCargo").textContent = souNox ? "Nox" : CARGOS[cargo]?.nome || "";
    $("#pCargo").hidden = $("#pCargo").previousElementSibling.hidden = semCargo;
    passoExclusao(0);
    carregarContato();
    carregarGanhos(cargo);
  }
  if (tela) window.scrollTo(0, 0);
}

function irParaLoja() {
  if (rotaPrivada(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  mostrarPagina();
}

async function excluirConta(senha) {
  const u = await getUsuarioAtual();
  if (!u) throw new Error("Sua sessão acabou. Entre de novo.");
  const login = await db.auth.signInWithPassword({ email: u.email, password: senha });
  if (login.error) throw login.error;
  const { error } = await db.rpc("excluir_minha_conta");
  if (error) throw error;
  await db.auth.signOut({ scope: "local" });
}

window.addEventListener("hashchange", mostrarPagina);
document.querySelectorAll("[data-loja]").forEach((b) => (b.onclick = irParaLoja));
document.querySelectorAll("[data-sistema]").forEach((b) => (b.onclick = () => {
  $("#menu").close();
  location.hash = "sistema";
}));
$("#sair").onclick = async () => { await sair(); irParaLoja(); atualizarBotaoConta(); };
$("#pedirExclusao").onclick = () => passoExclusao(1);
$("#simExcluir").onclick = () => passoExclusao(2);
document.querySelectorAll("[data-cancelar]").forEach((b) => (b.onclick = () => passoExclusao(0)));
$("#passoSenha").onsubmit = async (e) => {
  e.preventDefault();
  const botao = e.target.querySelector("button");
  const aviso = e.target.querySelector(".erro");
  const senha = e.target.elements.senha.value;
  if (!senha) return (aviso.textContent = "Digite sua senha.");
  botao.disabled = true;
  aviso.textContent = "";
  try {
    await excluirConta(senha);
    irParaLoja();
    atualizarBotaoConta();
    alert("Sua conta foi excluída.");
  } catch (erro) {
    aviso.textContent = /invalid login/i.test(erro.message) ? "Senha incorreta." : traduzirErro(erro);
  }
  botao.disabled = false;
};

db?.auth.onAuthStateChange((evento) => setTimeout(() => {
  atualizarBotaoConta();
  if (evento === "SIGNED_OUT" || evento === "INITIAL_SESSION") mostrarPagina();
}, 0));

// ===== MENU =====
$("#navMenu").innerHTML = [
  `<button type="button" data-secao="inicio">Início</button>`,
  `<button type="button" data-ir-catalogo="Todos">Catálogo de serviços</button>`,
  ...CATEGORIAS.map((c, n) => `<button type="button" data-secao="${n}">${c}</button>`),
  `<button type="button" data-secao="historia">Nossa história</button>`,
  `<button type="button" data-secao="portfolio">Portfólio</button>`,
  `<button type="button" data-secao="fluxo">Como funciona</button>`
].join("");

function irParaSecao(n) {
  $("#menu").close();
  if (n === "inicio") return voltarInicio("inicio");
  if (n === "historia") return voltarInicio("sec-historia");
  if (n === "portfolio") return voltarInicio("portfolio");
  if (n === "fluxo") return voltarInicio("sec-fluxo");
  const categoriaEscolhida = CATEGORIAS[Number(n)] || "Todos";
  abrirCatalogo(categoriaEscolhida);
  requestAnimationFrame(() => {
    document.getElementById(`sec-${n}`)?.scrollIntoView({ behavior: "smooth" });
  });
}

let ultimoScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y <= 24 || y < ultimoScrollY - 4) $(".topo").classList.remove("escondida");
  else if (y > ultimoScrollY + 6) $(".topo").classList.add("escondida");
  ultimoScrollY = y;
}, { passive: true });

// ===== EVENTOS =====
document.addEventListener("click", (e) => {
  if (e.target.tagName === "DIALOG") {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  const irCat = e.target.closest("[data-ir-catalogo]");
  if (irCat) {
    abrirCatalogo(irCat.dataset.irCatalogo || "Todos");
    return;
  }
  const b = e.target.closest("button");
  if (!b) return;
  const { add, menos, remover, ver, rolar, secao } = b.dataset;
  if (secao) irParaSecao(secao);
  if (add) alterar(add, 1);
  if (menos) alterar(menos, -1);
  if (remover) alterar(remover, -carrinho[remover]);
  if (ver) verDetalhes(ver);
  if (rolar) {
    const trilho = b.parentElement.querySelector(".trilho");
    trilho?.scrollBy({ left: Number(rolar) * trilho.clientWidth * 0.8, behavior: "smooth" });
  }
  if ("fechar" in b.dataset) b.closest("dialog").close();
});
$("#marcaTopo")?.addEventListener("click", (e) => {
  e.preventDefault();
  voltarInicio("inicio");
});
$("#voltarInicioVitrine")?.addEventListener("click", () => voltarInicio("inicio"));
$("#abrirCarrinho").onclick = () => $("#carrinho").showModal();
$("#finalizar").onclick = finalizar;
$("#abrirMenu").onclick = () => $("#menu").showModal();
$("#abrirConta").onclick = async () => {
  $("#menu").close();
  if (await getUsuarioAtual()) {
    location.hash = "conta";
    mostrarPagina();
    return;
  }
  formAuth.reset();
  definirModo(false);
  $("#conta").showModal();
};
$("#busca").oninput = (e) => {
  irParaLoja();
  modoVisao = "catalogo";
  aplicarVisaoLoja();
  desenharFileiras(e.target.value);
};

aplicarVisaoLoja();
desenharHero();
desenharFileiras();
desenharCarrinho();
observar();
atualizarBotaoConta();

// ===== CARGOS =====
const CARGOS = {
  cliente: { nome: "Cliente" },
  super_admin: {
    nome: "Super Admin", opcoes: {},
    regra: "Para aceitar: 10+ caracteres. Depois será obrigatória uma senha nova de 30+.",
    pode: "Administrar cargos de Admin e Vendedor, contas e atendimentos, dentro dos limites definidos pela Nox.",
    obrigacoes: "Proteger a conta com senha exclusiva de 30+ caracteres e agir sempre com registro e motivo."
  },
  vendedor: {
    nome: "Vendedor", regra: "A senha precisa de 10+ caracteres, com maiúscula, minúscula e número.",
    opcoes: { tickets: "Atender tickets" },
    pode: "Orientar o cliente sobre a solução certa, explicar valores e o pagamento 50% + 50% e passar o Pix combinado.",
    obrigacoes: "Atender com respeito, proteger os dados dos clientes e nunca pedir senhas."
  },
  admin: {
    nome: "Admin", regra: "A senha precisa de 14+ caracteres, com maiúscula, minúscula, número e símbolo.",
    opcoes: { supervisionar: "Supervisionar vendedores", silenciar: "Silenciar vendedores (até 7 dias)" },
    pode: "Supervisionar vendedores e silenciá-los por até 7 dias, conforme as permissões marcadas.",
    obrigacoes: "Agir com imparcialidade, registrar o motivo de cada silêncio e proteger os dados da loja."
  }
};

function textoErro(r) {
  if (r.erro === "bloqueado") return `Muitas tentativas. Tente após ${new Date(r.bloqueado_ate).toLocaleTimeString("pt-BR")}.`;
  if (r.erro === "senha_incorreta") return `Senha incorreta. Tentativas restantes: ${r.tentativas_restantes}.`;
  return "Não foi possível concluir.";
}

async function chamar(funcao, dados) {
  const { data, error } = await db.rpc(funcao, dados);
  if (error) throw error;
  return data;
}

const formPromo = $("#formPromo");

function preencherCargo() {
  const info = CARGOS[formPromo.elements.cargo.value];
  formPromo.elements.pode.value = info.pode;
  formPromo.elements.obrigacoes.value = info.obrigacoes;
  $("#opcoes").replaceChildren(...Object.entries(info.opcoes).map(([chave, rotulo]) => {
    const label = document.createElement("label");
    label.className = "marcar";
    const caixa = Object.assign(document.createElement("input"), { type: "checkbox", value: chave, checked: true });
    label.append(caixa, rotulo);
    return label;
  }));
}

const linha = (texto) => Object.assign(document.createElement("p"), { className: "item", textContent: texto });

let abaAtual = "";
function abrirSistema(cargo) {
  const { nome, abas } = SISTEMAS[cargo];
  $("#sisTitulo").textContent = nome;
  const abrirAba = (id) => {
    document.querySelectorAll("[data-painel]").forEach((p) => (p.hidden = p.dataset.painel !== id));
    $("#abas").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.aba === id));
    if (id === "avisos") {
      listarAvisos(); listarConvites();
      $("#blocoAlertas").hidden = !souNox;
      if (souNox) listarAlertas();
    }
    if (id === "equipe") listarEquipe();
    if (id === "fila") listarFila();
    if (id === "historico") listarHistorico();
    if (id === "financeiro") carregarFinanceiro();
    abaAtual = id;
  };
  $("#abas").replaceChildren(...Object.entries(abas).map(([id, rotulo]) => {
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: rotulo });
    b.dataset.aba = id;
    b.onclick = () => abrirAba(id);
    return b;
  }));
  abrirAba(abas[abaAtual] ? abaAtual : Object.keys(abas)[0]);
  if (cargo === "super_admin") {
    const select = formPromo.elements.cargo;
    select.querySelector('[value="super_admin"]')?.remove();
    if (souNox) select.add(new Option("Super Admin", "super_admin"));
    formPromo.reset();
    formPromo.elements.alvo.value = "";
    formPromo.querySelector(".erro").textContent = "";
    preencherCargo();
    listarContas();
  }
}

let pedidoBusca = 0;
async function listarContas() {
  aguardar("#listaContas", "Buscando contas...");
  const pedido = ++pedidoBusca;
  const termo = $("#buscaConta").value.trim().replace(/^@/, "");
  formPromo.elements.alvo.value = "";
  $("#guiaConta").textContent = "Buscando...";
  let consulta = db.from("perfis").select("user_id, nome, nome_usuario, email, tipo_conta")
    .not("user_id", "is", null).neq("tipo_conta", "super_admin").eq("banido", false).order("nome_usuario").limit(8);
  if (termo) consulta = consulta.ilike("nome_usuario", `%${termo.replace(/[\\%_]/g, "\\$&")}%`);
  const { data, error } = await consulta;
  if (pedido !== pedidoBusca) return;
  $("#guiaConta").textContent = error ? "Não foi possível buscar. Tente de novo." :
    data.length ? "Selecione um usuário" : termo ? `Nenhum usuário encontrado para "${termo}".` : "Ainda não há contas para promover.";
  $("#listaContas").replaceChildren(...(data || []).map((p) => {
    const b = Object.assign(document.createElement("button"), { type: "button", className: "item" });
    b.textContent = `${p.nome || "Sem nome"} · @${p.nome_usuario || p.email} · ${CARGOS[p.tipo_conta]?.nome}`;
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      formPromo.elements.alvo.value = p.user_id;
      $("#listaContas").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      $("#guiaConta").textContent = `Selecionado: @${p.nome_usuario || p.email}`;
    };
    return b;
  }));
}

async function listarConvites() {
  aguardar("#listaConvites", "Carregando convites...");
  const { data } = await db.from("convites_cargo").select("alvo_id, cargo, status")
    .order("criado_em", { ascending: false }).limit(20);
  const ids = (data || []).map((x) => x.alvo_id);
  const perfis = ids.length ? (await db.from("perfis").select("user_id, nome_usuario").in("user_id", ids)).data || [] : [];
  const nomes = Object.fromEntries(perfis.map((p) => [p.user_id, p.nome_usuario]));
  $("#listaConvites").replaceChildren(...(data?.length ? data.map((x) =>
    linha(`@${nomes[x.alvo_id] || "conta"} · ${CARGOS[x.cargo].nome} · ${x.status}`)) : [linha("Nenhum convite enviado.")]));
}

async function listarEquipe() {
  aguardar("#listaEquipe", "Carregando equipe...");
  const { data } = await db.from("perfis").select("nome, nome_usuario").eq("tipo_conta", "vendedor").order("nome_usuario");
  $("#listaEquipe").replaceChildren(...(data?.length ? data.map((p) => linha(`${p.nome || "Sem nome"} · @${p.nome_usuario}`))
    : [linha("Nenhum vendedor visível para a sua conta.")]));
}

async function listarAvisos() {
  aguardar("#avisos", "Carregando notificações...");
  const { data } = await db.from("notificacoes").select("id, mensagem")
    .eq("tipo", "convite_recusado").eq("lida", false).order("id", { ascending: false });
  $("#avisos").replaceChildren(...(data?.length ? [] : [linha("Nenhuma recusa pendente.")]), ...(data || []).map((n) => {
    const botao = Object.assign(document.createElement("button"), { type: "button", className: "btn secundario aviso-item", textContent: `${n.mensagem} (marcar como lida)` });
    botao.onclick = async () => { await db.rpc("marcar_notificacao_lida", { notificacao: n.id }); listarAvisos(); };
    return botao;
  }));
}

formPromo.elements.cargo.onchange = preencherCargo;
$("#buscaConta").oninput = listarContas;
$("#buscaConta").onkeydown = (e) => { if (e.key === "Enter") e.preventDefault(); };
formPromo.onsubmit = async (e) => {
  e.preventDefault();
  const f = formPromo.elements;
  const aviso = formPromo.querySelector(".erro");
  const botao = $("#confirmarConvite");
  if (!f.alvo.value) return (aviso.textContent = "Selecione um usuário no passo 1.");
  if (!f.pode.value.trim() || !f.obrigacoes.value.trim() || !f.senha.value) return (aviso.textContent = "Preencha os textos e a sua senha.");
  botao.disabled = true;
  aviso.textContent = "";
  try {
    const permissoes = Object.fromEntries([...$("#opcoes").querySelectorAll("input")].map((i) => [i.value, i.checked]));
    const r = await chamar("criar_convite_promocao", {
      alvo: f.alvo.value, novo_cargo: f.cargo.value, senha: f.senha.value,
      permissoes, pode_fazer: f.pode.value, obrigacoes: f.obrigacoes.value
    });
    aviso.textContent = r.ok ? "Convite enviado. Aguardando resposta." : textoErro(r);
  } catch (erro) {
    aviso.textContent = erro.message;
  }
  f.senha.value = "";
  botao.disabled = false;
};

// ----- Quem recebe o convite -----
const formConvite = $("#formConvite");
let convite = null;

async function verificarConvite() {
  const { data: sessao } = await db.auth.getSession();
  const user = sessao.session?.user;
  if (!user || $("#convite").open) return;
  const { data, error } = await db.from("convites_cargo").select("id, cargo, pode_fazer, obrigacoes, permissoes")
    .eq("alvo_id", user.id).eq("status", "pendente").maybeSingle();
  if (error) console.error(`Erro ao buscar convite: ${error.code} - ${error.message}`, error.details || "", error.hint || "");
  if (!data || $("#convite").open) return;
  convite = data;
  const info = CARGOS[data.cargo];
  formConvite.reset();
  formConvite.querySelectorAll("[data-senha]").forEach((i) => (i.type = "password"));
  formConvite.elements.usuario.value = user.email;
  $("#campoNova").hidden = $("#campoRepete").hidden = true;
  formConvite.querySelector(".erro").textContent = "";
  $("#convTitulo").textContent = `Convite para ${info.nome}`;
  const liberado = Object.entries(info.opcoes).filter(([k]) => data.permissoes[k]).map(([, v]) => v);
  $("#convPode").textContent = `${data.pode_fazer}\nPermissões: ${liberado.join(", ") || "nenhuma"}`;
  $("#convObrig").textContent = data.obrigacoes;
  $("#convRegra").textContent = info.regra;
  $("#convite").showModal();
}

async function aceitar() {
  const f = formConvite.elements;
  let senha = f.senha.value;
  if (!senha) throw new Error("Digite sua senha atual.");
  if (!$("#campoNova").hidden) {
    const forte = f.nova.value.length >= (convite.cargo === "admin" ? 14 : 10) && /[a-z]/.test(f.nova.value) &&
      /[A-Z]/.test(f.nova.value) && /[0-9]/.test(f.nova.value) && (convite.cargo !== "admin" || /[^A-Za-z0-9]/.test(f.nova.value));
    if (!forte) throw new Error(CARGOS[convite.cargo].regra);
    if (f.nova.value !== f.repete.value) throw new Error("As senhas novas não são iguais.");
    const { data } = await db.auth.getUser();
    const login = await db.auth.signInWithPassword({ email: data.user.email, password: senha });
    if (login.error) {
      console.error(`Reautenticação falhou: ${login.error.code} - ${login.error.message}`);
      throw new Error(traduzirErro(login.error));
    }
    const troca = await db.auth.updateUser({ password: f.nova.value, current_password: senha });
    if (troca.error) {
      console.error(`updateUser falhou: ${troca.error.status} ${troca.error.code} - ${troca.error.message}`);
      throw new Error(`A senha não foi trocada: ${troca.error.message}`);
    }
    const prova = await db.auth.signInWithPassword({ email: data.user.email, password: f.nova.value });
    if (prova.error) {
      console.error(`Senha nova não entrou: ${prova.error.code} - ${prova.error.message}`);
      throw new Error("Não consegui confirmar a senha nova. O cargo não foi alterado.");
    }
    senha = f.senha.value = f.nova.value;
    f.nova.value = f.repete.value = "";
    $("#campoNova").hidden = $("#campoRepete").hidden = true;
  }
  const r = await chamar("aceitar_convite", { convite: convite.id, senha });
  if (r.ok) {
    $("#convite").close();
    alert(`Pronto! Seu cargo agora é ${CARGOS[convite.cargo].nome}.`);
    atualizarBotaoConta();
    mostrarPagina();
    verificarSenhaForte();
    return;
  }
  if (r.erro === "senha_fraca") {
    $("#campoNova").hidden = $("#campoRepete").hidden = false;
    throw new Error("Sua senha não atende ao cargo. Crie uma mais forte.");
  }
  throw new Error(textoErro(r));
}

async function responder(acao) {
  const botoes = formConvite.querySelectorAll("button");
  const aviso = formConvite.querySelector(".erro");
  botoes.forEach((b) => (b.disabled = true));
  aviso.textContent = "";
  try { await acao(); } catch (erro) { aviso.textContent = erro.message; }
  botoes.forEach((b) => (b.disabled = false));
}

formConvite.onsubmit = (e) => { e.preventDefault(); responder(aceitar); };
$("#recusar").onclick = () => responder(async () => {
  await chamar("recusar_convite", { convite: convite.id });
  $("#convite").close();
});

db?.auth.onAuthStateChange((evento) => {
  if (evento === "INITIAL_SESSION" || evento === "SIGNED_IN") setTimeout(verificarConvite, 0);
});

$("#verSenhas").onchange = (e) =>
  formConvite.querySelectorAll("[data-senha]").forEach((i) => (i.type = e.target.checked ? "text" : "password"));

db?.auth.onAuthStateChange((evento) => {
  if (evento === "PASSWORD_RECOVERY") setTimeout(() => $("#recuperar").showModal(), 0);
});
$("#formRecuperar").onsubmit = async (e) => {
  e.preventDefault();
  const aviso = e.target.querySelector(".erro");
  const senha = e.target.elements.nova.value;
  if (senha.length < 6) return (aviso.textContent = "Use pelo menos 6 caracteres.");
  const { error } = await db.auth.updateUser({ password: senha });
  if (error) {
    console.error(`Redefinição falhou: ${error.code} - ${error.message}`);
    return (aviso.textContent = error.message);
  }
  e.target.reset();
  $("#recuperar").close();
  alert("Senha redefinida.");
};

// ===== TICKETS E CHAT =====
let chatAtual = null, chatCargo = null, chatAssinatura = "", ticketAberto = null;
const STATUS = { esperando: "Esperando atendimento", em_atendimento: "Em atendimento", encerrado: "Encerrado" };
const el = (tag, classe, texto) => Object.assign(document.createElement(tag), { className: classe || "", textContent: texto || "" });
const euId = async () => (await db.auth.getSession()).data.session?.user.id;

function ha(data) {
  const min = Math.max(0, Math.floor((Date.now() - new Date(data)) / 60000));
  return min < 60 ? `há ${min} min` : min < 1440 ? `há ${Math.floor(min / 60)} h` : `há ${Math.floor(min / 1440)} d`;
}
function perguntar(texto) {
  const d = $("#confirmar");
  $("#confirmarTexto").textContent = texto;
  d.returnValue = "";
  d.showModal();
  return new Promise((ok) => d.addEventListener("close", () => ok(d.returnValue === "sim"), { once: true }));
}
function resumoTicket(t) {
  const total = Number(t.valor_total);
  return [
    `Assunto: ${t.assunto}`,
    ...(t.itens || []).map((i) => `${i.qtd}x ${i.nome}`),
    total ? `Total estimado: a partir de ${dinheiro(total)} (entrada ${dinheiro(total / 2)} e entrega ${dinheiro(total / 2)})` : "Valor sob consulta",
    total && t.sob_consulta ? "Há também itens sob consulta." : "",
    `Mensagem inicial: ${t.mensagem_inicial || "nenhuma"}`,
    `Aberto em ${new Date(t.created_at).toLocaleString("pt-BR")}`,
    t.vendedor_nome ? `Atendente: @${t.vendedor_nome}` : ""
  ].filter(Boolean).join("\n");
}
const abrirChat = (id) => { location.hash = `ticket-${id}`; };

function cartaoTicket(t, eu) {
  const d = el("details", "ticket-card");
  d.open = ticketAberto === t.id;
  const s = el("summary");
  const esquerda = el("span");
  esquerda.append(el("strong", "", t.numero), el("small", "", `@${t.cliente_nome}`));
  const direita = el("span", "direita");
  direita.append(el("small", "", ha(t.created_at)), el("span", `selo ${t.status}`, STATUS[t.status]));
  s.append(esquerda, direita);
  s.onclick = () => { ticketAberto = d.open ? null : t.id; };
  const corpo = el("div", "corpo");
  corpo.append(el("p", "info", resumoTicket(t)));
  const botao = (texto, classe, acao) => {
    const b = el("button", classe, texto);
    b.type = "button";
    b.onclick = acao;
    corpo.append(b);
  };
  if (t.status === "esperando") {
    const extras = el("p", "info");
    corpo.append(extras);
    d.ontoggle = async () => {
      if (!d.open) return;
      const { data } = await db.from("ticket_mensagens").select("texto").eq("ticket_id", t.id).order("id");
      extras.textContent = (data || []).map((m) => `• ${m.texto}`).join("\n");
    };
    botao("Atender este ticket", "btn", async () => {
      if (!(await perguntar("Deseja atender este cliente?"))) return;
      const { error } = await db.rpc("assumir_ticket", { p_ticket: t.id });
      if (error) { alert(error.message); return listarFila(); }
      abrirChat(t.id);
    });
    botao("Deixar para outro vendedor", "btn secundario", () => { ticketAberto = null; d.open = false; });
  } else {
    botao(t.vendedor_id === eu ? "Abrir chat" : "Ler conversa", "btn", () => abrirChat(t.id));
    if (t.status === "encerrado" && chatCargo === "super_admin") botao("Excluir histórico deste ticket", "btn vermelho", () => {
      const form = $("#formExcluirHist");
      form.reset();
      form.dataset.ticket = t.id;
      form.querySelector(".erro").textContent = "";
      $("#excluirHistTexto").textContent = `Excluir ${t.numero} e suas mensagens? Não há como desfazer. A venda continua no balanço.`;
      $("#excluirHist").showModal();
    });
  }
  d.append(s, corpo);
  return d;
}

async function listarTickets(alvo, consulta, vazio) {
  aguardar(alvo, "Carregando tickets...");
  const { data, error } = await consulta;
  if (error) console.error(`Erro ao listar tickets: ${error.code} - ${error.message}`);
  const eu = await euId();
  $(alvo).replaceChildren(...(data?.length ? data.map((t) => cartaoTicket(t, eu))
    : [linha(error ? "Não foi possível carregar." : vazio)]));
}
const listarFila = () => listarTickets("#filaTickets", db.from("tickets").select("*").neq("status", "encerrado")
  .order("status", { ascending: false }).order("created_at"), "Nenhum ticket na fila.");
const listarHistorico = () => listarTickets("#historicoTickets", db.from("tickets").select("*")
  .eq("status", "encerrado").order("created_at", { ascending: false }).limit(100), "Nenhum ticket encerrado.");

async function listarMeus() {
  carregarDesempenho();
  aguardar("#listaMeus", "Carregando seus atendimentos...");
  const eu = await euId();
  const { data } = await db.from("tickets").select("*").eq("cliente_id", eu).order("created_at", { ascending: false });
  $("#listaMeus").replaceChildren(...(data?.length ? data.map((t) => {
    const b = el("button", "item", `${t.numero} · ${STATUS[t.status]} · ${ha(t.created_at)}`);
    if (t.status === "esperando") b.append(espera("Na fila", "mini"));
    b.onclick = () => abrirChat(t.id);
    return b;
  }) : [linha("Você ainda não abriu nenhum ticket.")]));
}

async function atualizarChat() {
  const id = chatAtual;
  if (!id) return;
  const [t, m, eu] = await Promise.all([
    db.from("tickets").select("*").eq("id", id).maybeSingle(),
    db.from("ticket_mensagens").select("id, autor_id, autor_nome, texto, created_at").eq("ticket_id", id).order("id").limit(500),
    euId()
  ]);
  if (id !== chatAtual) return;
  const k = t.data;
  if (t.error || m.error) console.error("Erro no chat:", (t.error || m.error).message);
  $("#chatTitulo").textContent = k ? `${k.numero} · ${STATUS[k.status]}` : "Atendimento indisponível";
  $("#chatInfo").textContent = k ? resumoTicket(k) : "";
  if (k && k.cliente_id !== eu) {
    const contato = (await db.rpc("contato_do_ticket", { p_ticket: id })).data;
    if (id !== chatAtual) return;
    if (contato) $("#chatInfo").textContent += `\nContato do cliente: ${contato}`;
  }
  const participa = Boolean(k && k.status !== "encerrado" && (k.cliente_id === eu || k.vendedor_id === eu));
  $("#formChat").hidden = !participa;
  const admin = ["admin", "super_admin"].includes(chatCargo);
  $("#chatEncerrar").hidden = !(k && k.status !== "encerrado" &&
    (admin || k.vendedor_id === eu || (k.cliente_id === eu && k.status === "esperando")));
  // aguardando atendente ou resposta do outro lado
  const parte = k && (k.cliente_id === eu || k.vendedor_id === eu);
  const aviso = !parte ? "" : k.status === "esperando" ? "Aguardando um atendente assumir..." :
    k.status === "em_atendimento" && m.data?.at(-1)?.autor_id === eu ? "Aguardando resposta..." : "";
  $("#chatEspera").hidden = !aviso;
  $("#chatEspera span").textContent = aviso;
  const assinatura = `${id}:${m.data?.length}`;
  if (assinatura === chatAssinatura) return;
  chatAssinatura = assinatura;
  $("#chatMsgs").replaceChildren(...(m.data?.length ? m.data.map((x) => {
    const balao = el("div", x.autor_id === eu ? "balao meu" : "balao");
    balao.append(el("small", "", `@${x.autor_nome} · ${new Date(x.created_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`), el("span", "", x.texto));
    return balao;
  }) : [linha("Nenhuma mensagem ainda.")]));
  $("#chatMsgs").scrollTop = $("#chatMsgs").scrollHeight;
}

$("#formChat").onsubmit = async (e) => {
  e.preventDefault();
  const campo = e.target.elements.texto;
  const texto = campo.value.trim();
  if (!texto) return;
  const botao = e.target.querySelector("button");
  botao.disabled = true;
  const { error } = await db.rpc("enviar_mensagem", { p_ticket: chatAtual, p_texto: texto });
  botao.disabled = false;
  $("#chatAviso").textContent = error ? error.message : "";
  if (!error) campo.value = "";
  atualizarChat();
};
$("#chatEncerrar").onclick = async () => {
  const id = chatAtual;
  const { data: t, error } = await db.from("tickets").select("*").eq("id", id).maybeSingle();
  if (error || !t) return ($("#chatAviso").textContent = "Não foi possível abrir o ticket.");
  // cliente cancelando na fila: só confirma
  if (t.status === "esperando" && t.cliente_id === (await euId())) {
    if (!(await perguntar("Cancelar este atendimento?"))) return;
    const r = await db.rpc("encerrar_ticket", { p_ticket: id });
    $("#chatAviso").textContent = r.error ? r.error.message : "";
    return atualizarChat();
  }
  const form = $("#formDesfecho");
  form.reset();
  form.dataset.ticket = id;
  form.elements.total.value = Number(t.valor_total) || "";
  form.querySelector(".erro").textContent = "";
  camposDesfecho();
  $("#desfecho").showModal();
};
$("#chatVoltar").onclick = () => history.back();
$("#meusTickets").onclick = () => { $("#menu").close(); location.hash = "tickets"; };

let voltas = 0;
if (db) setInterval(() => {
  if (document.hidden) return;
  if (!$("#paginaChat").hidden) atualizarChat();
  else if (++voltas % 3 === 0 && !$("#paginaSistema").hidden && !$('[data-painel="fila"]').hidden) listarFila();
}, 4000);

db?.auth.onAuthStateChange((evento) => {
  if (evento === "SIGNED_IN" || evento === "INITIAL_SESSION") setTimeout(retomarOrcamento, 0);
});
$("#conta").addEventListener("close", async () => {
  if (!$("#authMsg").classList.contains("ok") && !(await getUsuarioAtual())) {
    try { localStorage.removeItem(PENDENTE); } catch {}
  }
});
$("#abrirCarrinho").addEventListener("click", async () => {
  $("#avisoLogin").hidden = Boolean(await getUsuarioAtual());
});

// ===== ALERTAS (Nox) E SENHA DE 30+ (Super Admin) =====
async function listarAlertas() {
  aguardar("#listaAlertas", "Carregando alertas...");
  const { data } = await db.from("alertas_seguranca").select("mensagem, criado_em").order("id", { ascending: false }).limit(20);
  $("#listaAlertas").replaceChildren(...(data?.length ? data.map((a) =>
    linha(`${new Date(a.criado_em).toLocaleString("pt-BR")} · ${a.mensagem}`)) : [linha("Nenhum alerta.")]));
}

async function verificarSenhaForte() {
  const { data: sessao } = await db.auth.getSession();
  if (!sessao.session) return;
  const { data } = await db.rpc("precisa_trocar_senha");
  if (data !== true || $("#senhaForte").open) return;
  $("#formForte").elements.usuario.value = sessao.session.user.email;
  $("#senhaForte").showModal();
}

$("#formForte").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target.elements;
  const aviso = e.target.querySelector(".erro");
  const nova = f.nova.value;
  aviso.textContent = "";
  if (nova) {
    if (nova.length < 30 || !/[a-z]/.test(nova) || !/[A-Z]/.test(nova) || !/[0-9]/.test(nova) || !/[^A-Za-z0-9]/.test(nova))
      return (aviso.textContent = "Use 30+ caracteres com maiúscula, minúscula, número e símbolo.");
    if (nova !== f.repete.value) return (aviso.textContent = "As senhas novas não são iguais.");
    const login = await db.auth.signInWithPassword({ email: f.usuario.value, password: f.atual.value });
    if (login.error) return (aviso.textContent = traduzirErro(login.error));
    const troca = await db.auth.updateUser({ password: nova, current_password: f.atual.value });
    if (troca.error) return (aviso.textContent = troca.error.message);
  }
  const { data, error } = await db.rpc("confirmar_senha_forte", { senha: nova || f.atual.value });
  if (error || !data) return (aviso.textContent = error?.message || "Ainda não foi possível liberar. Confira a senha.");
  e.target.reset();
  $("#senhaForte").close();
  await atualizarBotaoConta();
  mostrarPagina();
};

db?.auth.onAuthStateChange((evento) => {
  if (evento === "SIGNED_IN" || evento === "INITIAL_SESSION") setTimeout(verificarSenhaForte, 0);
});

// ===== FORMA DE CONTATO =====
async function carregarContato() {
  const f = $("#formContato");
  f.reset();
  f.querySelector(".aviso").textContent = "";
  const { data: s } = await db.auth.getSession();
  if (!s.session) return;
  const { data, error } = await db.from("perfis").select("contato_tipo, contato_valor").eq("user_id", s.session.user.id).maybeSingle();
  if (error) return console.error(`Erro ao carregar contato: ${error.message}`);
  f.elements.tipo.value = data?.contato_tipo || "whatsapp";
  f.elements.valor.value = data?.contato_valor || "";
}
$("#formContato").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target;
  const { error } = await db.rpc("salvar_contato", { tipo: f.elements.tipo.value, valor: f.elements.valor.value });
  f.querySelector(".aviso").textContent = error ? error.message : "Contato salvo.";
};

// ===== VENDAS, GANHOS E DESPESAS (regras em supabase_vendas.sql) =====
const DESFECHOS = { pago_total: "Venda paga 100%", pago_entrada: "Venda com entrada paga", nao_pago: "Venda feita, não paga",
  nao_vendeu: "Não conseguiu vender", desistiu: "Cliente desistiu", suspeito: "Cliente suspeito", outro: "Outro" };
const reais = (v) => dinheiro(Number(v) || 0);
const formDesfecho = $("#formDesfecho");
formDesfecho.elements.desfecho.replaceChildren(new Option("Selecione o desfecho", ""),
  ...Object.entries(DESFECHOS).map(([v, t]) => new Option(t, v)));

function camposDesfecho() {
  const d = formDesfecho.elements.desfecho.value;
  const ver = { total: ["pago_total", "pago_entrada", "nao_pago"], pago: ["pago_entrada"], previsao: ["nao_pago"] };
  formDesfecho.querySelectorAll("[data-campo]").forEach((c) => {
    const nome = c.dataset.campo;
    c.hidden = nome === "motivo" ? !d : !ver[nome].includes(d);
  });
}
formDesfecho.elements.desfecho.onchange = camposDesfecho;
formDesfecho.oninput = () => {
  const f = formDesfecho.elements;
  const falta = f.desfecho.value === "pago_entrada" ? f.total.value - f.pago.value : f.desfecho.value === "nao_pago" ? +f.total.value : 0;
  $("#faltaReceber").textContent = falta > 0 ? `Falta receber: ${reais(falta)}` : "";
};
formDesfecho.onsubmit = async (e) => {
  e.preventDefault();
  const f = formDesfecho.elements;
  const aviso = formDesfecho.querySelector(".erro");
  if (!f.desfecho.value) return (aviso.textContent = "Selecione o desfecho.");
  const botao = formDesfecho.querySelector("button");
  botao.disabled = true;
  const { error } = await db.rpc("encerrar_com_desfecho", {
    p_ticket: formDesfecho.dataset.ticket, p_desfecho: f.desfecho.value,
    p_total: Number(f.total.value) || 0, p_pago: Number(f.pago.value) || 0,
    p_motivo: f.motivo.value, p_previsao: f.previsao.value || null
  });
  botao.disabled = false;
  if (error) return (aviso.textContent = error.message);
  $("#desfecho").close();
  atualizarChat();
};

async function carregarGanhos(cargo) {
  const bloco = $("#blocoGanhos");
  bloco.hidden = true;
  if (!["vendedor", "admin", "super_admin"].includes(cargo)) return;
  bloco.hidden = false;
  $("#ganhosResumo").textContent = "";
  $("#listaVendas").replaceChildren(espera("Carregando suas vendas..."));
  const [g, v] = await Promise.all([db.rpc("meus_ganhos"),
    db.from("vendas").select("*").eq("vendedor_id", await euId()).gt("valor_total", 0).order("criado_em", { ascending: false }).limit(30)]);
  if (g.error) {
    bloco.hidden = true;
    return console.error(`Erro nos ganhos: ${g.error.message}`);
  }
  $("#ganhosResumo").textContent = `Recebido: ${reais(g.data.recebido)}\nA receber: ${reais(g.data.a_receber)}\nVendas: ${g.data.vendas}`;
  $("#listaVendas").replaceChildren(...(v.data?.length ? v.data.map((x) => {
    const falta = x.valor_total - x.valor_pago;
    const item = el(falta > 0 ? "button" : "p", "item",
      `${x.ticket_numero} · ${reais(x.valor_pago)} de ${reais(x.valor_total)}${falta > 0 ? " · tocar para registrar pagamento" : ""}`);
    if (falta > 0) item.onclick = async () => {
      const digitado = prompt(`Quanto foi recebido agora? Falta ${reais(falta)}`);
      if (!digitado) return;
      const { error } = await db.rpc("registrar_pagamento", { p_venda: x.id, p_valor: Number(digitado.replace(",", ".")) || 0 });
      if (error) alert(error.message);
      carregarGanhos(cargo);
    };
    return item;
  }) : [linha("Nenhuma venda registrada.")]));
}

// ===== BALANÇO GERAL (o banco confere o cargo e faz os cálculos) =====
const CORES = { pago_total: "#22c55e", pago_entrada: "#a5f3fc", nao_pago: "#fbbf24", nao_vendeu: "#c4b5fd", desistiu: "#f87171", suspeito: "#ef4444", outro: "#64748b" };
const RISCOS = { perdas: "Perdas", inadimplencia: "A receber", custos: "Custos" };
const metrica = (rotulo, valor) => {
  const caixa = el("div", "metrica");
  caixa.append(el("small", "", rotulo), el("strong", "", valor));
  return caixa;
};

async function carregarFinanceiro() {
  $("#metricas").replaceChildren(espera("Calculando o balanço..."));
  aguardar("#listaDespesas", "Carregando despesas...");
  const [b, d] = await Promise.all([db.rpc("balanco", { p_periodo: $("#periodo").value }),
    db.from("despesas").select("*").order("id", { ascending: false }).limit(50)]);
  $("#novaDespesa").hidden = !souNox;
  if (b.error) return $("#metricas").replaceChildren(linha(b.error.message));
  const r = b.data;
  $("#metricas").replaceChildren(metrica("Entradas", reais(r.entradas)), metrica("Despesas", reais(r.despesas)),
    metrica("Saldo", reais(r.lucro)), metrica("A receber (total)", reais(r.a_receber)));

  const total = Object.values(r.desfechos).reduce((s, n) => s + n, 0);
  let soma = 0;
  const fatias = Object.entries(r.desfechos).map(([k, n]) => `${CORES[k]} ${(soma / total) * 100}% ${((soma += n) / total) * 100}%`);
  $("#rosca").style.background = `conic-gradient(${total ? fatias.join(",") : "var(--borda) 0 100%"})`;
  $("#roscaTotal").textContent = total;
  $("#legenda").replaceChildren(...Object.entries(r.desfechos).map(([k, n]) => {
    const item = el("li", "", `${DESFECHOS[k]}: ${n} (${Math.round((n / total) * 100)}%)`);
    item.style.setProperty("--cor", CORES[k]);
    return item;
  }));
  $("#riscos").replaceChildren(...Object.entries(r.riscos).map(([k, p]) => {
    const coluna = el("div", `risco ${p >= 50 ? "alto" : p >= 25 ? "medio" : ""}`);
    const barra = el("i");
    barra.style.height = `${p}%`;
    const trilho = el("span");
    trilho.append(barra);
    coluna.append(el("strong", "", `${p}%`), trilho, el("small", "", `${RISCOS[k]}: ${p >= 50 ? "alto" : p >= 25 ? "médio" : "baixo"}`));
    return coluna;
  }));

  $("#listaDespesas").replaceChildren(...(d.data?.length ? d.data.map((x) => {
    const item = el("div", "item", `${x.data.split("-").reverse().join("/")} · ${reais(x.valor)} · ${x.categoria || "Sem categoria"}\n${x.descricao}\nMotivo: ${x.motivo || "-"}`);
    if (souNox) {
      const apagar = el("button", "btn secundario", "Excluir");
      apagar.onclick = async () => {
        if (!(await perguntar(`Excluir a despesa "${x.descricao}"?`))) return;
        const { error } = await db.rpc("excluir_despesa", { p_id: x.id });
        if (error) alert(error.message);
        carregarFinanceiro();
      };
      item.append(document.createElement("br"), apagar);
    }
    return item;
  }) : [linha("Nenhuma despesa lançada.")]));
}
$("#periodo").onchange = carregarFinanceiro;
$("#novaDespesa").onclick = () => {
  $("#formDespesa").reset();
  $("#formDespesa .erro").textContent = "";
  $("#despesa").showModal();
};

// envia um formulário sem permitir duplo clique
async function enviar(form, acao) {
  const botao = form.querySelector("button");
  const aviso = form.querySelector(".erro");
  botao.disabled = true;
  aviso.textContent = "";
  const erro = await acao();
  botao.disabled = false;
  aviso.textContent = erro || "";
  return !erro;
}
$("#formDespesa").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target.elements;
  const ok = await enviar(e.target, async () => (await db.rpc("lancar_despesa", {
    p_valor: Number(f.valor.value) || 0, p_motivo: f.motivo.value, p_descricao: f.descricao.value, p_categoria: f.categoria.value
  })).error?.message);
  if (ok) { $("#despesa").close(); carregarFinanceiro(); }
};
$("#formExcluirHist").onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target;
  const ok = await enviar(form, async () => {
    const { data, error } = await db.rpc("excluir_ticket_historico", { p_ticket: form.dataset.ticket, p_senha: form.elements.senha.value });
    if (error) return error.message;
    if (!data.ok) return data.erro === "bloqueado" ? "Muitas tentativas. Aguarde 1 minuto." : "Senha incorreta.";
  });
  form.elements.senha.value = "";
  if (ok) { $("#excluirHist").close(); listarHistorico(); }
};

// ===== MEU DESEMPENHO (só os dados da própria conta) =====
async function carregarDesempenho() {
  const bloco = $("#blocoDesempenho");
  bloco.hidden = true;
  if (!["vendedor", "admin", "super_admin"].includes(chatCargo)) return;
  const { data: r, error } = await db.rpc("meu_desempenho");
  if (error) return;
  bloco.hidden = false;
  $("#meusNumeros").replaceChildren(metrica("Atendimentos", r.atendimentos), metrica("Vendas", r.vendas),
    metrica("Vendido", reais(r.vendido)), metrica("A receber", reais(r.a_receber)));
  const ranking = (titulo, campo) => {
    const topo = r.servicos.filter((s) => s[campo] > 0).sort((a, b) => b[campo] - a[campo]).slice(0, 3);
    return linha(`${titulo}\n${topo.map((s) => `${s.nome}: ${s[campo]}`).join("\n") || "Sem dados ainda"}`);
  };
  $("#meusServicos").replaceChildren(ranking("Mais vendidos", "vendidos"), ranking("Mais atendidos", "atendidos"), ranking("Mais desistências", "desistencias"));
  $("#minhasDicas").replaceChildren(...r.dicas.map(linha));
}
