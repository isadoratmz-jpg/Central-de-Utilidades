// Central de Utilidades - script.js
// Projeto Integrador - Programação Web I

/* ===================== FUNÇÕES GERAIS ===================== */

// transforma o texto digitado em número (aceita vírgula)
function lerNumero(texto) {
  texto = texto.trim();
  if (texto.includes(",")) {
    texto = texto.replace(/\./g, "").replace(",", ".");
  }
  if (texto === "" || isNaN(texto)) {
    return NaN;
  }
  return Number(texto);
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function criarLinha(rotulo, valor, final) {
  const classe = final ? "linha-resultado final" : "linha-resultado";
  return `<div class="${classe}"><span>${rotulo}</span><span>${valor}</span></div>`;
}

function mostrarErro(caixa, mensagem) {
  caixa.innerHTML = `<p class="erro">${mensagem}</p>`;
}

/* ===================== NAVEGAÇÃO ===================== */

const telas = document.querySelectorAll(".tela");
const linksMenu = document.querySelectorAll(".menu-link");

function mostrarTela(nome) {
  // mostra só a tela escolhida
  telas.forEach(function (tela) {
    tela.hidden = tela.id !== "tela-" + nome;
  });

  // destaca o item do menu da tela atual
  linksMenu.forEach(function (link) {
    link.classList.toggle("ativo", link.dataset.tela === nome);
  });

  window.scrollTo(0, 0);
}

// todos os elementos com data-tela mudam de tela ao clicar
document.querySelectorAll("[data-tela]").forEach(function (elemento) {
  elemento.addEventListener("click", function (evento) {
    evento.preventDefault();
    mostrarTela(elemento.dataset.tela);
  });
});

/* ===================== 1. CALCULADORA DE DESCONTOS ===================== */

function calcularDesconto(preco, percentual) {
  const economia = preco * (percentual / 100);
  const precoFinal = preco - economia;
  return { economia: economia, precoFinal: precoFinal };
}

const formDesconto = document.getElementById("form-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

formDesconto.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const preco = lerNumero(document.getElementById("preco").value);
  const percentual = lerNumero(document.getElementById("desconto").value);

  if (isNaN(preco) || preco <= 0) {
    mostrarErro(resultadoDesconto, "Informe um preço original maior que zero.");
    return;
  }
  if (isNaN(percentual) || percentual < 0 || percentual > 100) {
    mostrarErro(resultadoDesconto, "O desconto deve ser um número entre 0 e 100.");
    return;
  }

  const resultado = calcularDesconto(preco, percentual);

  resultadoDesconto.innerHTML =
    "<h3>Resultado</h3>" +
    criarLinha("Preço original:", formatarMoeda(preco)) +
    criarLinha("Desconto (" + percentual + "%):", formatarMoeda(resultado.economia)) +
    criarLinha("Preço final:", formatarMoeda(resultado.precoFinal), true);
});

/* ===================== 2. CALCULADORA DE PARCELAS ===================== */

function calcularParcela(total, quantidade) {
  return total / quantidade;
}

const formParcelas = document.getElementById("form-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

formParcelas.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const total = lerNumero(document.getElementById("total").value);
  const quantidade = lerNumero(document.getElementById("qtd-parcelas").value);

  if (isNaN(total) || total <= 0) {
    mostrarErro(resultadoParcelas, "Informe um valor total maior que zero.");
    return;
  }
  if (isNaN(quantidade) || quantidade < 1 || !Number.isInteger(quantidade)) {
    mostrarErro(resultadoParcelas, "A quantidade de parcelas deve ser um número inteiro de 1 em diante.");
    return;
  }

  const parcela = calcularParcela(total, quantidade);

  resultadoParcelas.innerHTML =
    "<h3>Resultado</h3>" +
    criarLinha("Valor total:", formatarMoeda(total)) +
    criarLinha("Quantidade de parcelas:", quantidade) +
    criarLinha("Valor de cada parcela:", formatarMoeda(parcela), true) +
    '<p class="detalhes">Parcelamento sem juros.</p>';
});

/* ===================== 3. SIMULADOR DE INVESTIMENTOS ===================== */

function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;

  for (let mes = 1; mes <= meses; mes++) {
    // primeiro o rendimento, depois o aporte no final do mês
    saldo = saldo + saldo * (taxa / 100);
    saldo = saldo + aporte;
  }

  const totalInvestido = inicial + aporte * meses;
  const rendimento = saldo - totalInvestido;

  return { saldo: saldo, totalInvestido: totalInvestido, rendimento: rendimento };
}

const formInvestimento = document.getElementById("form-investimento");
const resultadoInvestimento = document.getElementById("resultado-investimento");

formInvestimento.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const inicial = lerNumero(document.getElementById("inicial").value);
  const aporte = lerNumero(document.getElementById("aporte").value);
  const taxa = lerNumero(document.getElementById("taxa").value);
  const meses = lerNumero(document.getElementById("meses").value);

  if (isNaN(inicial) || inicial < 0) {
    mostrarErro(resultadoInvestimento, "O investimento inicial deve ser zero ou maior.");
    return;
  }
  if (isNaN(aporte) || aporte < 0) {
    mostrarErro(resultadoInvestimento, "O aporte mensal deve ser zero ou maior.");
    return;
  }
  if (isNaN(taxa) || taxa < 0) {
    mostrarErro(resultadoInvestimento, "A taxa de rendimento deve ser zero ou maior.");
    return;
  }
  if (isNaN(meses) || meses < 1 || !Number.isInteger(meses)) {
    mostrarErro(resultadoInvestimento, "O período deve ser um número inteiro de meses, de 1 em diante.");
    return;
  }

  const r = simularInvestimento(inicial, aporte, taxa, meses);

  resultadoInvestimento.innerHTML =
    "<h3>Resultado da simulação</h3>" +
    criarLinha("Saldo final:", formatarMoeda(r.saldo), true) +
    criarLinha("Total investido:", formatarMoeda(r.totalInvestido)) +
    criarLinha("Rendimento obtido:", formatarMoeda(r.rendimento)) +
    '<div class="detalhes">' +
    "Investimento inicial: " + formatarMoeda(inicial) + "<br>" +
    "Aportes (" + meses + " meses): " + formatarMoeda(aporte * meses) + "<br>" +
    "Taxa de rendimento: " + taxa.toLocaleString("pt-BR") + "% ao mês" +
    "</div>";
});

/* ===================== 4. DIVISOR DE DESPESAS ===================== */

// cada despesa é um objeto { descricao, valor }
let despesas = [];

const formDespesa = document.getElementById("form-despesa");
const formDivisao = document.getElementById("form-divisao");
const listaDespesas = document.getElementById("lista-despesas");
const resultadoDespesas = document.getElementById("resultado-despesas");
const erroDespesa = document.getElementById("erro-despesa");
const campoPessoas = document.getElementById("pessoas");

function calcularTotal(lista) {
  let total = 0;
  for (let i = 0; i < lista.length; i++) {
    total += lista[i].valor;
  }
  return total;
}

function calcularPorPessoa(total, pessoas) {
  return total / pessoas;
}

// evita que o texto digitado vire HTML
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function desenharLista() {
  listaDespesas.innerHTML = "";

  if (despesas.length === 0) {
    listaDespesas.innerHTML = '<li class="item-vazio">Nenhuma despesa adicionada.</li>';
    return;
  }

  despesas.forEach(function (despesa, posicao) {
    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.className = "nome";
    nome.textContent = despesa.descricao;

    const valor = document.createElement("span");
    valor.textContent = formatarMoeda(despesa.valor);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-remover";
    botao.textContent = "Remover";
    botao.setAttribute("aria-label", "Remover " + despesa.descricao);
    botao.addEventListener("click", function () {
      removerDespesa(posicao);
    });

    item.append(nome, valor, botao);
    listaDespesas.appendChild(item);
  });
}

function atualizarResultado() {
  if (despesas.length === 0) {
    resultadoDespesas.innerHTML = '<p class="vazio">Adicione pelo menos uma despesa para ver o resultado.</p>';
    return;
  }

  const total = calcularTotal(despesas);
  const pessoas = lerNumero(campoPessoas.value);

  let html = "<h3>Resultado</h3>" + criarLinha("Total das despesas:", formatarMoeda(total));

  if (isNaN(pessoas) || pessoas < 1 || !Number.isInteger(pessoas)) {
    html += '<p class="detalhes">Informe a quantidade de pessoas (número inteiro maior que zero) para ver quanto cada uma paga.</p>';
  } else {
    html += criarLinha("Quantidade de pessoas:", pessoas);
    html += criarLinha("Valor por pessoa:", formatarMoeda(calcularPorPessoa(total, pessoas)), true);
  }

  html += '<div class="detalhes">Detalhamento das despesas:<ul>';
  for (let i = 0; i < despesas.length; i++) {
    html += "<li>" + escapar(despesas[i].descricao) + ": " + formatarMoeda(despesas[i].valor) + "</li>";
  }
  html += "</ul></div>";

  resultadoDespesas.innerHTML = html;
}

function removerDespesa(posicao) {
  despesas.splice(posicao, 1);
  desenharLista();
  atualizarResultado();
}

formDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const campoDescricao = document.getElementById("descricao");
  const campoValor = document.getElementById("valor-despesa");
  const descricao = campoDescricao.value.trim();
  const valor = lerNumero(campoValor.value);

  campoDescricao.classList.remove("invalido");
  campoValor.classList.remove("invalido");
  erroDespesa.textContent = "";

  if (descricao === "") {
    erroDespesa.textContent = "Informe a descrição da despesa.";
    campoDescricao.classList.add("invalido");
    return;
  }
  if (isNaN(valor) || valor <= 0) {
    erroDespesa.textContent = "Informe um valor maior que zero.";
    campoValor.classList.add("invalido");
    return;
  }

  despesas.push({ descricao: descricao, valor: valor });

  campoDescricao.value = "";
  campoValor.value = "";
  campoDescricao.focus();

  desenharLista();
  atualizarResultado();
});

formDivisao.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (despesas.length === 0) {
    mostrarErro(resultadoDespesas, "Adicione pelo menos uma despesa antes de dividir.");
    return;
  }

  const pessoas = lerNumero(campoPessoas.value);
  if (isNaN(pessoas) || pessoas < 1 || !Number.isInteger(pessoas)) {
    mostrarErro(resultadoDespesas, "A quantidade de pessoas deve ser um número inteiro maior que zero.");
    return;
  }

  atualizarResultado();
});

// atualiza o valor por pessoa enquanto digita
campoPessoas.addEventListener("input", atualizarResultado);

desenharLista();
