
const form = document.getElementById('form-imc');
const campoPeso = document.getElementById('peso');
const campoAltura = document.getElementById('altura');
const caixaResultado = document.getElementById('resultado');
const botaoLimpar = document.getElementById('btn-limpar');


function lerNumero(texto) {
  return parseFloat(texto.replace(',', '.'));
}


function calcularIMC(pesoKg, alturaCm) {
  const alturaM = alturaCm / 100;
  return pesoKg / (alturaM * alturaM);
}


function classificarIMC(imc) {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 25)   return 'Peso normal';
  if (imc < 30)   return 'Sobrepeso';
  if (imc < 35)   return 'Obesidade grau I';
  if (imc < 40)   return 'Obesidade grau II';
  return 'Obesidade grau III';
}


function mostrarMensagem(html) {
  caixaResultado.className = 'mt-4';
  caixaResultado.innerHTML = html;
}


form.addEventListener('submit', function (evento) {
  evento.preventDefault(); 

  const peso = lerNumero(campoPeso.value);
  const altura = lerNumero(campoAltura.value);


  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    mostrarMensagem('Bruh, coloque um peso e altura.');
    return;
  }
  if (altura < 40 || altura > 250) {
    mostrarMensagem('Essa altura não é humana irmão 😭.');
    return;
  }

  const imc = calcularIMC(peso, altura);
  const classificacao = classificarIMC(imc);

  mostrarMensagem(
    '<strong>IMC: ' + imc.toFixed(1).replace('.', ',') + '</strong><br>' +
    classificacao
  );
});


botaoLimpar.addEventListener('click', function () {
  campoPeso.value = '';
  campoAltura.value = '';
  caixaResultado.className = 'mt-4 d-none';
  campoPeso.focus();
});
