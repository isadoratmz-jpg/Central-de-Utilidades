// Central de Utilidades - script.js (Entrega 2)
// Projeto Integrador - Programação Web I

/* ===================== FUNÇÕES GERAIS ===================== */

// pede um número ao usuário
// retorna null se cancelar e NaN se o valor for inválido
function pedirNumero(mensagem) {
  const resposta = prompt(mensagem);

  if (resposta === null) {
    return null;
  }

  const texto = resposta.trim().replace(",", ".");
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

function formatarMoeda(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

/* ===================== 1. CALCULADORA DE DESCONTOS ===================== */

function calcularPrecoFinal(preco, percentual) {
  const valorDesconto = preco * (percentual / 100);
  return preco - valorDesconto;
}

function calculadoraDescontos() {
  const preco = pedirNumero("Informe o preço original do produto (R$):");
  if (preco === null) {
    return;
  }
  if (isNaN(preco) || preco <= 0) {
    alert("Preço inválido. Informe um valor maior que zero.");
    return;
  }

  const percentual = pedirNumero("Informe o percentual de desconto (0 a 100):");
  if (percentual === null) {
    return;
  }
  if (isNaN(percentual) || percentual < 0 || percentual > 100) {
    alert("Desconto inválido. Informe um valor entre 0 e 100.");
    return;
  }

  const precoFinal = calcularPrecoFinal(preco, percentual);
  const economia = preco - precoFinal;

  alert(
    "CALCULADORA DE DESCONTOS\n\n" +
    "Preço original: " + formatarMoeda(preco) + "\n" +
    "Desconto: " + percentual + "%\n" +
    "Valor economizado: " + formatarMoeda(economia) + "\n" +
    "Preço final: " + formatarMoeda(precoFinal)
  );
}

/* ===================== 2. CALCULADORA DE PARCELAS ===================== */

function calcularParcela(total, quantidade) {
  return total / quantidade;
}

function calculadoraParcelas() {
  const total = pedirNumero("Informe o valor total da compra (R$):");
  if (total === null) {
    return;
  }
  if (isNaN(total) || total <= 0) {
    alert("Valor inválido. Informe um valor maior que zero.");
    return;
  }

  const quantidade = pedirNumero("Informe a quantidade de parcelas:");
  if (quantidade === null) {
    return;
  }
  if (isNaN(quantidade) || quantidade < 1 || !Number.isInteger(quantidade)) {
    alert("Quantidade de parcelas inválida. Informe um número inteiro a partir de 1.");
    return;
  }

  const parcela = calcularParcela(total, quantidade);

  alert(
    "CALCULADORA DE PARCELAS\n\n" +
    "Valor total: " + formatarMoeda(total) + "\n" +
    "Quantidade de parcelas: " + quantidade + "\n" +
    "Valor de cada parcela: " + formatarMoeda(parcela)
  );
}

/* ===================== 3. SIMULADOR DE INVESTIMENTOS ===================== */

function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;

  for (let mes = 1; mes <= meses; mes++) {
    // primeiro o rendimento, depois o aporte no final do mês
    saldo = saldo + saldo * (taxa / 100);
    saldo = saldo + aporte;
  }

  return saldo;
}

function simuladorInvestimentos() {
  const inicial = pedirNumero("Informe o valor inicial do investimento (R$):");
  if (inicial === null) {
    return;
  }
  if (isNaN(inicial) || inicial < 0) {
    alert("Valor inicial inválido. Informe zero ou mais.");
    return;
  }

  const aporte = pedirNumero("Informe o valor do aporte mensal (R$):");
  if (aporte === null) {
    return;
  }
  if (isNaN(aporte) || aporte < 0) {
    alert("Aporte inválido. Informe zero ou mais.");
    return;
  }

  const taxa = pedirNumero("Informe a taxa de rendimento mensal (%):");
  if (taxa === null) {
    return;
  }
  if (isNaN(taxa) || taxa < 0) {
    alert("Taxa inválida. Informe zero ou mais.");
    return;
  }

  const meses = pedirNumero("Informe o período do investimento (em meses):");
  if (meses === null) {
    return;
  }
  if (isNaN(meses) || meses < 1 || !Number.isInteger(meses)) {
    alert("Período inválido. Informe um número inteiro de meses a partir de 1.");
    return;
  }

  const saldoFinal = simularInvestimento(inicial, aporte, taxa, meses);
  const totalInvestido = inicial + aporte * meses;
  const rendimento = saldoFinal - totalInvestido;

  alert(
    "SIMULADOR DE INVESTIMENTOS\n\n" +
    "Saldo final: " + formatarMoeda(saldoFinal) + "\n" +
    "Total investido: " + formatarMoeda(totalInvestido) + "\n" +
    "Rendimento obtido: " + formatarMoeda(rendimento)
  );
}

/* ===================== 4. DIVISOR DE DESPESAS ===================== */

// cada despesa é um objeto com descrição e valor
function criarDespesa(descricao, valor) {
  return { descricao: descricao, valor: valor };
}

// percorre o array somando o valor de cada despesa
function calcularTotal(lista) {
  let total = 0;

  for (let i = 0; i < lista.length; i++) {
    total = total + lista[i].valor;
  }

  return total;
}

function dividirDespesas(total, pessoas) {
  return total / pessoas;
}

// monta o texto com cada despesa cadastrada
function montarDetalhamento(lista) {
  let texto = "";

  for (let i = 0; i < lista.length; i++) {
    texto = texto + "- " + lista[i].descricao + ": " + formatarMoeda(lista[i].valor) + "\n";
  }

  return texto;
}

// pede as despesas ao usuário e devolve o array
function cadastrarDespesas() {
  const despesas = [];
  let outra = "s";

  do {
    const descricao = prompt("Informe a descrição da despesa (ex.: Almoço):");

    if (descricao === null) {
      outra = "n"; // cancelar encerra o cadastro
    } else if (descricao.trim() === "") {
      alert("A descrição não pode ficar vazia.");
    } else {
      const valor = pedirNumero("Informe o valor da despesa \"" + descricao.trim() + "\" (R$):");

      if (valor === null) {
        outra = "n";
      } else if (isNaN(valor) || valor <= 0) {
        alert("Valor inválido. Informe um número maior que zero.");
      } else {
        despesas.push(criarDespesa(descricao.trim(), valor));

        const resposta = prompt("Despesa adicionada! Deseja informar outra? (s/n)");
        if (resposta === null || resposta.trim().toLowerCase() !== "s") {
          outra = "n";
        }
      }
    }
  } while (outra === "s");

  return despesas;
}

function divisorDespesas() {
  const despesas = cadastrarDespesas();

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const total = calcularTotal(despesas);

  const pessoas = pedirNumero("Informe a quantidade de pessoas que vão dividir:");
  if (pessoas === null) {
    return;
  }
  if (isNaN(pessoas) || pessoas < 1 || !Number.isInteger(pessoas)) {
    alert("Quantidade de pessoas inválida. Informe um número inteiro a partir de 1.");
    return;
  }

  const porPessoa = dividirDespesas(total, pessoas);

  alert(
    "DIVISOR DE DESPESAS\n\n" +
    "Total das despesas: " + formatarMoeda(total) + "\n" +
    "Quantidade de pessoas: " + pessoas + "\n" +
    "Valor por pessoa: " + formatarMoeda(porPessoa) + "\n\n" +
    "Despesas cadastradas:\n" +
    montarDetalhamento(despesas)
  );
}

/* ===================== MENU PRINCIPAL ===================== */

function iniciar() {
  let opcao;

  do {
    opcao = prompt(
      "CENTRAL DE UTILIDADES\n\n" +
      "1 - Calculadora de descontos\n" +
      "2 - Calculadora de parcelas\n" +
      "3 - Simulador de investimentos\n" +
      "4 - Divisor de despesas\n" +
      "0 - Sair\n\n" +
      "Escolha uma opção:"
    );

    // cancelar fecha o menu
    if (opcao === null) {
      opcao = "0";
    }

    switch (opcao.trim()) {
      case "1":
        calculadoraDescontos();
        break;
      case "2":
        calculadoraParcelas();
        break;
      case "3":
        simuladorInvestimentos();
        break;
      case "4":
        divisorDespesas();
        break;
      case "0":
        alert("Até a próxima!");
        break;
      default:
        alert("Opção inválida. Escolha um número de 0 a 4.");
    }
  } while (opcao.trim() !== "0");
}
