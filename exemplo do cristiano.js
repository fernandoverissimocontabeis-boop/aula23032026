const readline = require("readline");
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
 
 
   
rl.question("Informe o valor 1: ", (valor1) => {
    rl.question("Informe o valor 2: ", (valor2) => {
        valor1 = Number(valor1);
        valor2 = Number(valor2);
 
    if (valor1 > valor2) {
        console.log("A valor1 variável é maior que a valor2.");
    } else if (valor1 < valor2) {
        console.log("A valor2 variável é maior que a valor1.");
    }
 
    if (valor1 == valor2) {
        console.log("As variáveis são iguais.");
    } else if (valor1 != valor2) {
        console.log("As variáveis são diferentes.");
    }
 
    rl.close();
  });
})
 