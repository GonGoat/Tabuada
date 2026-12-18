const formulario = document.getElementById("formulario");
const campoNumero = document.getElementById("numero");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const numero = Number(campoNumero.value);
  resultado.innerHTML = "<h2 class='h5 mb-3'>Resultado</h2>";

  for (let contador = 1; contador <= 10; contador++) {
    const linha = document.createElement("p");
    linha.textContent = `${numero} x ${contador} = ${numero * contador}`;
    resultado.appendChild(linha);
  }
});
