const SUPABASE_URL = "https://mymtkjwctgmyeqimgpcp.supabase.co";
const SUPABASE_KEY = "sb_publishable_JFHVHHedFmETcOrSpZowqA_JTx4KvGT"; // chave pública: a proteção vem do RLS
// se a biblioteca não carregar (sem internet), a vitrine continua funcionando
// mostra no console a mensagem exata de qualquer erro do Supabase
async function buscarComLog(url, opcoes) {
  const resposta = await fetch(url, opcoes);
  if (!resposta.ok) {
    const caminho = new URL(url.url || url).pathname;
    resposta.clone().text().then((texto) => console.error("Supabase", resposta.status, caminho, texto));
  }
  return resposta;
}
const db = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { global: { fetch: buscarComLog } })
  : null;

// ===== PRODUTOS: edite aqui. FUTURO: carregar de um banco de dados =====
// PREÇOS PROVISÓRIOS, atualizar depois: robux x R$ 0,040 (custo suposto) + 15% de margem.
// imagem: deixe "" para o espaço reservado, ou coloque o caminho (ex.: "img/pacote.png")
// infoExtra: troque em cada pacote pelo texto que quiser (use \n para nova linha)
const INFO_PADRAO = "Prazo e forma de entrega: a definir.\nNunca pedimos a senha da sua conta.";
const produtos = [
  { id: 1, nome: "Primeiros Passos", categoria: "Iniciais", robux: 40, preco: 1.84, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 2, nome: "Recarga Rápida", categoria: "Iniciais", robux: 80, preco: 3.68, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 3, nome: "Pacote Inicial", categoria: "Iniciais", robux: 120, preco: 5.52, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 4, nome: "Kit Novato", categoria: "Iniciais", robux: 160, preco: 7.36, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 5, nome: "Recarga do Dia", categoria: "Iniciais", robux: 200, preco: 9.20, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 6, nome: "Kit Jogador", categoria: "Iniciais", robux: 240, preco: 11.04, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 7, nome: "Começo Forte", categoria: "Iniciais", robux: 320, preco: 14.72, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 8, nome: "Pacote Evolução", categoria: "Intermediários", robux: 400, preco: 18.40, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 9, nome: "Carga Extra", categoria: "Intermediários", robux: 500, preco: 23.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 10, nome: "Subindo de Nível", categoria: "Intermediários", robux: 600, preco: 27.60, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 11, nome: "Kit Aventura", categoria: "Intermediários", robux: 700, preco: 32.20, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 12, nome: "Carga Reforçada", categoria: "Intermediários", robux: 800, preco: 36.80, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 13, nome: "Pacote Destaque", categoria: "Intermediários", robux: 1000, preco: 46.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 14, nome: "Jogador Frequente", categoria: "Intermediários", robux: 1200, preco: 55.20, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 15, nome: "Mega Recarga", categoria: "Grandes", robux: 1500, preco: 69.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 16, nome: "Cofre Gamer", categoria: "Grandes", robux: 1700, preco: 78.20, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 17, nome: "Kit Veterano", categoria: "Grandes", robux: 2000, preco: 92.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 18, nome: "Carga Turbo", categoria: "Grandes", robux: 2500, preco: 115.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 19, nome: "Pacote Campeão", categoria: "Grandes", robux: 3000, preco: 138.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 20, nome: "Arsenal Completo", categoria: "Grandes", robux: 3500, preco: 161.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 21, nome: "Reserva de Temporada", categoria: "Grandes", robux: 4000, preco: 184.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 22, nome: "Pacote Elite", categoria: "Supremos", robux: 4500, preco: 207.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 23, nome: "Cofre Premium", categoria: "Supremos", robux: 5000, preco: 230.00, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 24, nome: "Pacote Mestre", categoria: "Supremos", robux: 6000, preco: 276.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 25, nome: "Carga Máxima", categoria: "Supremos", robux: 7500, preco: 345.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 26, nome: "Pacote Lendário", categoria: "Supremos", robux: 10000, preco: 460.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 27, nome: "Cofre Supremo", categoria: "Supremos", robux: 15000, preco: 690.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 28, nome: "Coleção Definitiva", categoria: "Supremos", robux: 22500, preco: 1035.00, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 29, nome: "Combo Duo", categoria: "Combos", robux: 280, preco: 12.88, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 30, nome: "Combo Trio", categoria: "Combos", robux: 880, preco: 40.48, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 31, nome: "Combo de Fim de Semana", categoria: "Combos", robux: 1360, preco: 62.56, descricao: "", infoExtra: INFO_PADRAO, destaque: true, imagem: "" },
  { id: 32, nome: "Combo Esquadrão", categoria: "Combos", robux: 2280, preco: 104.88, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 33, nome: "Combo Turma", categoria: "Combos", robux: 3300, preco: 151.80, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 34, nome: "Combo Clã", categoria: "Combos", robux: 5250, preco: 241.50, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 35, nome: "Combo Torneio", categoria: "Combos", robux: 11000, preco: 506.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 36, nome: "Presente Gamer", categoria: "Especiais", robux: 100, preco: 4.60, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 37, nome: "Oferta Relâmpago", categoria: "Especiais", robux: 450, preco: 20.70, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 38, nome: "Edição de Férias", categoria: "Especiais", robux: 950, preco: 43.70, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 39, nome: "Especial de Aniversário", categoria: "Especiais", robux: 1750, preco: 80.50, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 40, nome: "Pacote Festa", categoria: "Especiais", robux: 2750, preco: 126.50, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 41, nome: "Especial de Temporada", categoria: "Especiais", robux: 5500, preco: 253.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" },
  { id: 42, nome: "Edição Colecionador", categoria: "Especiais", robux: 8000, preco: 368.00, descricao: "", infoExtra: INFO_PADRAO, destaque: false, imagem: "" }
];
const HERO_ID = 28; // pacote do banner
// ===== SEÇÕES: edite as listas de ids =====
const EM_ALTA = [2, 6, 13, 15, 29, 37];
const MENOS_DESTAQUE = [1, 4, 5, 14, 24, 36];
const DESCONTOS = {}; // id: porcentagem. Ex.: { 8: 10 }. Só cadastre descontos reais.
produtos.forEach((p) => {
  if (!DESCONTOS[p.id]) return;
  p.precoAntigo = p.preco;
  p.preco = Math.round(p.preco * (100 - DESCONTOS[p.id])) / 100;
});
const CATEGORIAS = ["Destaques", "Em alta", "Iniciais", "Intermediários", "Grandes", "Supremos", "Combos", "Especiais", "Com desconto", "Menos destaque"];
const pertence = (p, cat) =>
  cat === "Destaques" ? p.destaque :
  cat === "Em alta" ? EM_ALTA.includes(p.id) :
  cat === "Menos destaque" ? MENOS_DESTAQUE.includes(p.id) :
  cat === "Com desconto" ? Boolean(p.precoAntigo) :
  p.categoria === cat;
const CHAVE = "minhaloja_carrinho_v2"; // chave nova: os ids antigos não valem mais

const $ = (s) => document.querySelector(s);
const dinheiro = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const porId = (id) => produtos.find((p) => p.id === Number(id));
const robux = (q) => `${q.toLocaleString("pt-BR")} Robux`;

// ===== IMAGENS (pasta img/) =====
// Para um novo tipo de item, crie outro grupo aqui e use tipo: "nome_do_grupo" no produto.
const IMAGENS = {
  robux: {
    bronze: "img/robux-bronze.png",
    prata: "img/robux-prata.png",
    verde: "img/robux-verde.png",
    azul: "img/robux-azul.png",
    roxo: "img/robux-roxo.png",
    dourado: "img/robux-dourado.png"
  }
};
// só busca arquivos que já existem; ao subir prata ou bronze, inclua o nome aqui
const IMAGENS_PRONTAS = ["dourado", "roxo", "azul", "verde"];
const RARIDADES = ["bronze", "prata", "verde", "azul", "roxo", "dourado"];
const LIMITES = [10, 25, 60, 150, 400]; // preço em R$ onde começa a próxima cor

// cor pelo preço; pacote popular (destaque ou em alta) sobe uma cor
function raridade(p) {
  const preco = p.precoAntigo || p.preco; // desconto não muda a cor
  let nivel = LIMITES.filter((limite) => preco >= limite).length;
  if (p.destaque || EM_ALTA.includes(p.id)) nivel++;
  return RARIDADES[Math.min(nivel, RARIDADES.length - 1)];
}

// campo "imagem" preenchido no produto tem prioridade sobre a cor automática
function arte(p) {
  const tipo = p.tipo || "robux";
  const cor = raridade(p);
  const pronta = tipo !== "robux" || IMAGENS_PRONTAS.includes(cor);
  const caminho = p.imagem || (pronta ? IMAGENS[tipo]?.[cor] : "");
  return `<div class="capa">${caminho ? `<img src="${caminho}" alt="${p.nome}">` : "Imagem em breve"}</div>`;
}

// arquivo que ainda não existe vira o espaço reservado, sem quebrar a página
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG" && e.target.closest(".capa")) e.target.replaceWith("Imagem em breve");
}, true);

// ===== CARRINHO (formato: { idDoProduto: quantidade }) =====
let carrinho = carregar();

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE)) || {};
    // ignora produtos que não existem mais e quantidades inválidas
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
// soma em centavos para evitar erro de arredondamento
const totalCarrinho = () => itensDoCarrinho().reduce((s, i) => s + Math.round(i.preco * 100) * i.qtd, 0) / 100;

function desenharCarrinho() {
  const itens = itensDoCarrinho();
  $("#contador").textContent = itens.reduce((s, i) => s + i.qtd, 0);
  $("#abrirCarrinho").setAttribute("aria-label", `Carrinho: ${$("#contador").textContent} itens`);
  $("#itens").innerHTML = itens.map((i) => `
    <li>
      <div class="linha"><span>${i.nome} (${robux(i.robux)})</span><strong>${dinheiro(i.preco * i.qtd)}</strong></div>
      <div class="linha">
        <div>
          <button class="btn secundario" data-menos="${i.id}" aria-label="Diminuir">−</button>
          ${i.qtd}
          <button class="btn secundario" data-add="${i.id}" aria-label="Aumentar">+</button>
        </div>
        <button class="btn secundario" data-remover="${i.id}">Remover</button>
      </div>
    </li>`).join("") || "<li>Seu carrinho está vazio. Escolha um pacote no catálogo.</li>";
  $("#total").textContent = dinheiro(totalCarrinho());
  $("#finalizar").disabled = !itens.length;
}

// ===== CATÁLOGO =====
function desenharHero() {
  const p = porId(HERO_ID) || produtos[0];
  $("#hero").innerHTML = `
    <div class="hero-texto">
      <h1>${p.nome}</h1>
      <p class="qtd">${robux(p.robux)}</p>
      <p class="preco">${dinheiro(p.preco)}</p>
      <div class="acoes">
        <button class="btn" data-add="${p.id}">Adicionar ao carrinho</button>
        <button class="btn secundario" data-ver="${p.id}">Ver detalhes</button>
      </div>
    </div>
    <div class="hero-arte">${arte(p)}</div>`;
}

function desenharFileiras(termo = "") {
  const limpar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const busca = limpar(termo.trim());
  const html = CATEGORIAS.map((cat, n) => {
    const lista = produtos.filter((p) =>
      pertence(p, cat) && limpar(`${p.nome} ${p.robux} robux`).includes(busca));
    if (!lista.length) return cat === "Com desconto" && !busca
      ? `<section class="fileira" id="sec-${n}"><h2>${cat}</h2><p class="nada">Nenhum pacote com desconto no momento.</p></section>` : "";
    return `
      <section class="fileira" id="sec-${n}">
        <h2>${cat}</h2>
        <button class="seta esq" data-rolar="-1" aria-label="Anterior">‹</button>
        <div class="trilho">${lista.map((p) => `
          <button class="card" data-ver="${p.id}">
            ${arte(p)}
            <h3>${p.nome}</h3>
            <span class="qtd">${robux(p.robux)}</span>
          </button>`).join("")}
        </div>
        <button class="seta dir" data-rolar="1" aria-label="Próximo">›</button>
      </section>`;
  }).join("");
  $("#fileiras").innerHTML = html;
  $("#vazio").hidden = html !== "";
  $("#hero").hidden = busca !== "";
}

function verDetalhes(id) {
  const p = porId(id);
  $("#detalhes").innerHTML = `
    <div class="linha"><h2>${p.nome}</h2><button class="btn secundario" data-fechar aria-label="Fechar">✕</button></div>
    ${arte(p)}
    <dl class="dados">
      <div><dt>Você recebe</dt><dd class="qtd">${robux(p.robux)}</dd></div>
      <div><dt>Preço</dt><dd class="preco">${p.precoAntigo ? `<s>${dinheiro(p.precoAntigo)}</s>` : ""}${dinheiro(p.preco)}</dd></div>
    </dl>
    <h3>Informações importantes</h3>
    <p class="info">${p.infoExtra}</p>
    <button class="btn" data-add="${p.id}" data-fechar>Adicionar ao carrinho</button>`;
  $("#detalhes").showModal();
}

// ===== PEDIDO =====
async function salvarPedidoSupabase(ticket, itens, total) {
  if (!db) throw new Error("Supabase indisponível");
  const { error } = await db.from("pedidos").insert([{
    pacote: itens.map((i) => `${i.qtd}x ${i.nome} (${robux(i.robux)})`).join(", "),
    valor: total,
    status: "pendente",
    ticket_codigo: ticket
  }]);
  if (error) throw error;
}

async function finalizar() {
  const itens = itensDoCarrinho();
  if (!itens.length) return;
  // pedidos só podem ser criados por quem está logado (regra do banco)
  if (!(await getUsuarioAtual())) {
    $("#carrinho").close();
    formAuth.reset();
    definirModo(false);
    mensagem("Entre ou crie uma conta para finalizar o pedido.", true);
    $("#conta").showModal();
    return;
  }
  $("#finalizar").disabled = true;
  const ticket = `#TCK-${Math.floor(1000 + Math.random() * 9000)}`;
  const texto = [`Cosmic Store - Pedido ${ticket}`, ...itensDoCarrinho().map((i) => `${i.qtd}x ${i.nome} (${robux(i.robux)}): ${dinheiro(i.preco * i.qtd)}`), `Total: ${dinheiro(totalCarrinho())}`].join("\n");
  let statusBanco = "Pedido salvo no banco.";
  try {
    await salvarPedidoSupabase(ticket, itens, totalCarrinho());
  } catch (erro) {
    console.error("Erro ao salvar pedido:", erro);
    statusBanco = "Não foi possível salvar o pedido no banco agora.";
  }
  $("#finalizar").disabled = false;
  // FUTURO: gerar Pix e receber o comprovante (validar sempre no servidor)
  $("#resumo").innerHTML = `
    <h2>Resumo do pedido</h2>
    <div class="ticket"><pre>${texto}</pre></div>
    <p class="aviso">${statusBanco} Nenhum pagamento foi feito.</p>
    <div class="acoes">
      <button class="btn" id="copiar">Copiar resumo</button>
      <button class="btn secundario" data-fechar>Fechar</button>
    </div>`;
  $("#carrinho").close();
  $("#resumo").showModal();
  $("#copiar").onclick = async (e) => {
    const botao = e.target;
    try {
      await navigator.clipboard.writeText(texto);
      botao.textContent = "Copiado";
    } catch {
      botao.textContent = "Toque no texto e copie";
    }
  };
}

// ===== AUTENTICAÇÃO (Supabase Auth + tabela perfis) =====
// O perfil é criado por um gatilho no banco (supabase_perfis.sql), sempre como cliente.
const REGRA_USUARIO = /^[A-Za-z_]{3,}$/;

// apaga as contas de teste antigas que ficavam no navegador
try { ["minhaloja_usuarios", "minhaloja_sessao"].forEach((c) => localStorage.removeItem(c)); } catch {}

function exigirBanco() {
  if (!db) throw new Error("Sem conexão com o servidor. Verifique a internet e recarregue.");
}

async function registrarUsuario({ nome, nome_usuario, email, senha }) {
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
      data: { nome: nome.trim(), nome_usuario: usuario.toLowerCase() },
      emailRedirectTo: location.protocol.startsWith("http") ? location.origin + location.pathname : undefined
    }
  });
  if (error) throw error;
  if (data.user && data.user.identities?.length === 0) throw new Error("Esse e-mail já tem conta. Use Entrar.");
  return Boolean(data.session); // false = falta confirmar o e-mail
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

// ===== TELAS DE CONTA =====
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
    comErro = true; // volta para o canto até a pessoa corrigir algo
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
formAuth.onchange = ajustarBotao; // preenchimento automático
deslizante.onclick = () => {
  if (enviando) return;
  if (deslizante.classList.contains("centro")) formAuth.requestSubmit();
  else definirModo(!modoCadastro);
};
// tocar na barra, fora do botão, também troca de modo (mesmo com os campos preenchidos)
$(".deslizante").onclick = (e) => {
  if (e.target === e.currentTarget) definirModo(!modoCadastro);
};

// ----- Página de configurações (endereço: #conta) -----
function passoExclusao(passo) {
  $("#pedirExclusao").hidden = passo !== 0;
  $("#passoConfirmar").hidden = passo !== 1;
  $("#passoSenha").hidden = passo !== 2;
  $("#passoSenha").reset();
  $("#passoSenha .erro").textContent = "";
}

const SISTEMAS = {
  vendedor: { nome: "Sistema Vendedor", abas: { futuro: "Tickets e bots" } },
  admin: { nome: "Sistema Admin", abas: { equipe: "Vendedores", futuro: "Tickets e bots" } },
  super_admin: { nome: "Sistema SA", abas: { promover: "Promover conta", avisos: "Notificações e convites", futuro: "Tickets e bots" } }
};

// o cargo sempre vem do banco; esconder botões é só visual, o RLS é que protege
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
async function mostrarPagina() {
  const pedido = ++pedidoPagina;
  const rota = location.hash;
  const privada = rota === "#conta" || rota === "#sistema";
  const u = privada ? await getUsuarioAtual() : null;
  const cargo = u ? await meuCargo() : null;
  if (pedido !== pedidoPagina) return; // a pessoa já mudou de tela

  const sistema = Boolean(u && rota === "#sistema" && SISTEMAS[cargo]);
  const conta = Boolean(u && !sistema);
  $("main").hidden = sistema || conta;
  $("#paginaConta").hidden = !conta;
  $("#paginaSistema").hidden = !sistema;
  document.body.classList.toggle("fora", sistema || conta);
  if (u) mostrarAcesso(cargo);
  if (sistema) abrirSistema(cargo);
  if (conta) {
    $("#pNome").textContent = u.nome;
    $("#pUsuario").textContent = u.nome_usuario ? `@${u.nome_usuario}` : "-";
    $("#pEmail").textContent = u.email;
    $("#pCargo").textContent = CARGOS[cargo]?.nome || "-";
    passoExclusao(0);
  }
  if (sistema || conta) window.scrollTo(0, 0);
}

function irParaLoja() {
  if (location.hash === "#conta" || location.hash === "#sistema") {
    history.replaceState(null, "", location.pathname + location.search);
  }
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

// acompanha entrada e saída (setTimeout evita travar o Supabase)
db?.auth.onAuthStateChange((evento) => setTimeout(() => {
  atualizarBotaoConta();
  if (evento === "SIGNED_OUT" || evento === "INITIAL_SESSION") mostrarPagina();
}, 0));

// ===== MENU =====
$("#navMenu").innerHTML = CATEGORIAS.map((c, n) => `<button data-secao="${n}">${c}</button>`).join("");

function irParaSecao(n) {
  $("#menu").close();
  irParaLoja();
  if ($("#busca").value) { $("#busca").value = ""; desenharFileiras(); }
  requestAnimationFrame(() => document.getElementById(`sec-${n}`)?.scrollIntoView({ behavior: "smooth" }));
}

// Barra superior: esconde ao descer e reaparece ao subir um pouco
let ultimoScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y <= 24 || y < ultimoScrollY - 4) $(".topo").classList.remove("escondida");
  else if (y > ultimoScrollY + 6) $(".topo").classList.add("escondida");
  ultimoScrollY = y;
}, { passive: true });

// ===== EVENTOS =====
document.addEventListener("click", (e) => {
  // clique no fundo escuro fecha a janela
  if (e.target.tagName === "DIALOG") {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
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
    trilho.scrollBy({ left: rolar * trilho.clientWidth * 0.8, behavior: "smooth" });
  }
  if ("fechar" in b.dataset) b.closest("dialog").close();
});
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
$("#busca").oninput = (e) => { irParaLoja(); desenharFileiras(e.target.value); };

desenharHero();
desenharFileiras();
desenharCarrinho();
atualizarBotaoConta();

// ===== CARGOS (quem decide é o banco; a tela só mostra) =====
const CARGOS = {
  cliente: { nome: "Cliente" },
  super_admin: { nome: "Super Admin" },
  vendedor: {
    nome: "Vendedor", regra: "A senha precisa de 10+ caracteres, com maiúscula, minúscula e número.",
    opcoes: { tickets: "Atender tickets (futuro)", bots: "Usar bots (futuro)" },
    pode: "Cuidar das vendas. Tickets e bots chegarão em etapas futuras.",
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

// ----- Super admin -----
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

function abrirSistema(cargo) {
  const { nome, abas } = SISTEMAS[cargo];
  $("#sisTitulo").textContent = nome;
  const abrirAba = (id) => {
    document.querySelectorAll("[data-painel]").forEach((p) => (p.hidden = p.dataset.painel !== id));
    $("#abas").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.aba === id));
    if (id === "avisos") { listarAvisos(); listarConvites(); }
    if (id === "equipe") listarEquipe();
  };
  $("#abas").replaceChildren(...Object.entries(abas).map(([id, rotulo]) => {
    const b = Object.assign(document.createElement("button"), { type: "button", textContent: rotulo });
    b.dataset.aba = id;
    b.onclick = () => abrirAba(id);
    return b;
  }));
  abrirAba(Object.keys(abas)[0]);
  if (cargo === "super_admin") {
    formPromo.reset();
    formPromo.elements.alvo.value = "";
    formPromo.querySelector(".erro").textContent = "";
    preencherCargo();
    listarContas();
  }
}

let pedidoBusca = 0;
async function listarContas() {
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
  const { data } = await db.from("convites_cargo").select("alvo_id, cargo, status")
    .order("criado_em", { ascending: false }).limit(20);
  const ids = (data || []).map((x) => x.alvo_id);
  const perfis = ids.length ? (await db.from("perfis").select("user_id, nome_usuario").in("user_id", ids)).data || [] : [];
  const nomes = Object.fromEntries(perfis.map((p) => [p.user_id, p.nome_usuario]));
  $("#listaConvites").replaceChildren(...(data?.length ? data.map((x) =>
    linha(`@${nomes[x.alvo_id] || "conta"} · ${CARGOS[x.cargo].nome} · ${x.status}`)) : [linha("Nenhum convite enviado.")]));
}

async function listarEquipe() {
  const { data } = await db.from("perfis").select("nome, nome_usuario").eq("tipo_conta", "vendedor").order("nome_usuario");
  $("#listaEquipe").replaceChildren(...(data?.length ? data.map((p) => linha(`${p.nome || "Sem nome"} · @${p.nome_usuario}`))
    : [linha("Nenhum vendedor visível para a sua conta.")]));
}

async function listarAvisos() {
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
  formConvite.elements.usuario.value = user.email; // o gerenciador de senhas salva na conta certa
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
    // só segue para o cargo se a senha nova realmente entrar
    const prova = await db.auth.signInWithPassword({ email: data.user.email, password: f.nova.value });
    if (prova.error) {
      console.error(`Senha nova não entrou: ${prova.error.code} - ${prova.error.message}`);
      throw new Error("Não consegui confirmar a senha nova. O cargo não foi alterado.");
    }
    // a senha já mudou: daqui em diante a atual é a nova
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

// só ao abrir o site ou entrar na conta
db?.auth.onAuthStateChange((evento) => {
  if (evento === "INITIAL_SESSION" || evento === "SIGNED_IN") setTimeout(verificarConvite, 0);
});

$("#verSenhas").onchange = (e) =>
  formConvite.querySelectorAll("[data-senha]").forEach((i) => (i.type = e.target.checked ? "text" : "password"));

// ----- Redefinição de senha pelo link enviado pelo Supabase -----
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
