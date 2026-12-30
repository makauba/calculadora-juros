const formatoMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

document.getElementById('calcular').addEventListener('click', () => {
  const valorInicial = Number(document.getElementById('valorInicial').value) || 0;
  const aporteMensal = Number(document.getElementById('aporteMensal').value) || 0;
  const taxa = (Number(document.getElementById('taxa').value) || 0) / 100;
  const meses = Number(document.getElementById('meses').value) || 0;

  let saldo = valorInicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa) + aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const juros = saldo - totalInvestido;

  document.getElementById('resultado').innerHTML = `
    <p>Total investido: <strong>${formatoMoeda.format(totalInvestido)}</strong></p>
    <p>Juros ganhos: <strong>${formatoMoeda.format(juros)}</strong></p>
    <p>Valor final: <strong>${formatoMoeda.format(saldo)}</strong></p>
  `;
});
