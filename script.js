// script.js
function verificarNumero() {
const n = parseInt(document.getElementById('numero').value);
const res = document.getElementById('resultado');


if (isNaN(n)) {
res.textContent = 'Digite um número válido!';
return;
}


if (n > 0) res.textContent = 'positivo';
else if (n < 0) res.textContent = 'negativo';
else res.textContent = 'nulo';
}