let numero = 1;

while (numero <= 5) {
  console.log("Número:", numero);
  numero++;
}

let contador = 1;

do {
  console.log("Contador:", contador);
  contador++;
} while (contador <= 5);

for (let i = 1; i <= 3; i++) {
    console.log("Valor:", i);
  }

  let frutas = ["melancia", "mamão", "melão"];

  frutas.forEach(function(fruta) {
    console.log("Fruta:", fruta);
  });

  let numeros = [1, 2, 3, 4];

let dobro = numeros.map(function(num) {
  return num * 2;
});

console.log("Dobro:", dobro);