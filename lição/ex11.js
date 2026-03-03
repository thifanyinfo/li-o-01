const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Vetor fixo
const numeros = [10, 20, 30, 40, 50];

// 🔹 Somatória
let soma = 0;
for (let i = 0; i < numeros.length; i++) {
  soma += numeros[i];
}

console.log("Vetor:", numeros);
console.log("Soma total:", soma);

// 🔹 Busca
rl.question("Digite um número para buscar no vetor: ", (entrada) => {
  const numero = Number(entrada);

  const posicao = numeros.indexOf(numero);

  if (posicao !== -1) {
    console.log("Número encontrado na posição:", posicao);
  } else {
    console.log("Número não encontrado.");
  }

  rl.close();
});