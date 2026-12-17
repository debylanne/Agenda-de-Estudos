// Agenda de Estudos
const atividades = [
  { id: 1, disciplina: "Front-End", atividade: "Criar a Agenda de Estudos", data: "2026-12-20", prioridade: "Alta", concluida: false },
  { id: 2, disciplina: "Banco de Dados", atividade: "Modelar o diagrama ER", data: "2026-12-22", prioridade: "Média", concluida: false },
  { id: 3, disciplina: "Inglês", atividade: "Ler o texto da unidade 4", data: "2026-12-23", prioridade: "Baixa", concluida: false }
];

function formatarData(data) {
  return data.split("-").reverse().join("/");
}

function criarElemento(tag, classes, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classes;
  elemento.textContent = texto;
  return elemento;
}

function criarCard(item) {
  const coluna = criarElemento("div", "col-12 col-md-6", "");
  const card = criarElemento("div", "card janela h-100", "");
  const corpo = criarElemento("div", "card-body text-break", "");

  corpo.append(
    criarElemento("h3", "card-title h5", item.disciplina),
    criarElemento("p", "card-text mb-1", item.atividade),
    criarElemento("p", "card-text mb-1", "Entrega: " + formatarData(item.data)),
    criarElemento("p", "card-text", "Prioridade: " + item.prioridade)
  );

  if (item.concluida) {
    card.classList.add("concluida");
  }

  const botaoConcluir = criarElemento("button", "btn btn-success btn-sm me-2", item.concluida ? "Reabrir" : "Concluir");
  botaoConcluir.addEventListener("click", function () {
    alternarConclusao(item.id);
  });

  const botaoExcluir = criarElemento("button", "btn btn-outline-danger btn-sm", "Excluir");
  botaoExcluir.addEventListener("click", function () {
    abrirConfirmacao(item.id);
  });

  corpo.append(botaoConcluir, botaoExcluir);

  card.append(corpo);
  coluna.append(card);
  return coluna;
}

function atualizarContadores() {
  const feitas = atividades.filter(function (item) { return item.concluida; }).length;
  document.querySelector("#total").textContent = atividades.length;
  document.querySelector("#pendentes").textContent = atividades.length - feitas;
  document.querySelector("#concluidas").textContent = feitas;
}

function mostrarAtividades() {
  const lista = document.querySelector("#lista");
  let visiveis = atividades;

  const texto = document.querySelector("#busca").value.trim().toLowerCase();
  const prioridade = document.querySelector("#filtro").value;

  visiveis = atividades.filter(function (item) {
    const combinaTexto = item.disciplina.toLowerCase().includes(texto) || item.atividade.toLowerCase().includes(texto);
    const combinaPrioridade = prioridade === "Todas" || item.prioridade === prioridade;
    return combinaTexto && combinaPrioridade;
  });

  lista.innerHTML = "";
  visiveis.forEach(function (item) {
    lista.append(criarCard(item));
  });

  document.querySelector("#mensagem-vazia").classList.toggle("d-none", visiveis.length > 0);
  atualizarContadores();
}

let proximoId = 4;

function mostrarErro(campo, mensagem) {
  document.querySelector("#erro-" + campo).textContent = mensagem;
}

function validarTexto(campo) {
  const valor = document.querySelector("#" + campo).value.trim();
  let mensagem = "";

  if (valor === "") {
    mensagem = "Preencha este campo.";
  } else if (valor.length < 3) {
    mensagem = "Digite pelo menos 3 caracteres.";
  }

  mostrarErro(campo, mensagem);
  return mensagem === "";
}

function validarObrigatorio(campo, mensagem) {
  const vazio = document.querySelector("#" + campo).value === "";
  mostrarErro(campo, vazio ? mensagem : "");
  return !vazio;
}

function mostrarAlerta(mensagem) {
  const alerta = criarElemento("div", "alert alert-success alert-dismissible fade show", mensagem);
  alerta.setAttribute("role", "alert");

  const fechar = criarElemento("button", "btn-close", "");
  fechar.type = "button";
  fechar.setAttribute("data-bs-dismiss", "alert");
  fechar.setAttribute("aria-label", "Fechar");

  alerta.append(fechar);
  document.querySelector("#area-alerta").replaceChildren(alerta);
}

function cadastrarAtividade(evento) {
  evento.preventDefault();

  const disciplinaOk = validarTexto("disciplina");
  const atividadeOk = validarTexto("atividade");
  const dataOk = validarObrigatorio("data", "Informe a data de entrega.");
  const prioridadeOk = validarObrigatorio("prioridade", "Escolha a prioridade.");

  if (!disciplinaOk || !atividadeOk || !dataOk || !prioridadeOk) {
    return;
  }

  atividades.push({
    id: proximoId,
    disciplina: document.querySelector("#disciplina").value.trim(),
    atividade: document.querySelector("#atividade").value.trim(),
    data: document.querySelector("#data").value,
    prioridade: document.querySelector("#prioridade").value,
    concluida: false
  });
  proximoId++;

  document.querySelector("#formulario").reset();
  mostrarAlerta("Atividade cadastrada com sucesso!");
  mostrarAtividades();
}

document.querySelector("#formulario").addEventListener("submit", cadastrarAtividade);

let idParaExcluir = null;

function alternarConclusao(id) {
  const item = atividades.find(function (a) { return a.id === id; });
  item.concluida = !item.concluida;
  mostrarAtividades();
}

function abrirConfirmacao(id) {
  idParaExcluir = id;
  bootstrap.Modal.getOrCreateInstance(document.querySelector("#modal-excluir")).show();
}

function excluirAtividade() {
  const posicao = atividades.findIndex(function (a) { return a.id === idParaExcluir; });
  if (posicao !== -1) {
    atividades.splice(posicao, 1);
  }
  bootstrap.Modal.getOrCreateInstance(document.querySelector("#modal-excluir")).hide();
  mostrarAtividades();
}

document.querySelector("#confirmar-exclusao").addEventListener("click", excluirAtividade);

document.querySelector("#busca").addEventListener("input", mostrarAtividades);
document.querySelector("#filtro").addEventListener("change", mostrarAtividades);

mostrarAtividades();
