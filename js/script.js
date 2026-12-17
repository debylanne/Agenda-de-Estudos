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

  lista.innerHTML = "";
  visiveis.forEach(function (item) {
    lista.append(criarCard(item));
  });

  document.querySelector("#mensagem-vazia").classList.toggle("d-none", visiveis.length > 0);
  atualizarContadores();
}

mostrarAtividades();
