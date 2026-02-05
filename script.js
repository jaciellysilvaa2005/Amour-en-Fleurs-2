const precos = {
  mini: 4,
  rosa: 10,
  girassol: 15
};

const quantidades = {
  mini: 0,
  rosa: 0,
  girassol: 0
};

function alterarQuantidade(item, valor) {
  if (quantidades[item] + valor < 0) return;

  quantidades[item] += valor;
  document.getElementById(item).innerText = quantidades[item];

  atualizarTotal();
}

function atualizarTotal() {
  let total = 0;
  for (let item in quantidades) {
    total += quantidades[item] * precos[item];
  }
  document.getElementById("total").innerText = total.toFixed(2);
}

function finalizarPedido() {
  let mensagem = "🌸 Pedido Amour en Fleurs 🌸\n\n";
  let total = 0;

  for (let item in quantidades) {
    if (quantidades[item] > 0) {
      mensagem += `${item}: ${quantidades[item]} unidade(s)\n`;
      total += quantidades[item] * precos[item];
    }
  }

  mensagem += `\nTotal: R$ ${total.toFixed(2)}`;

  const url = `https://wa.me/5533988012511?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}
