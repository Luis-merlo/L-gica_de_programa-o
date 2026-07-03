//Dois Números; Operadores Aritiméticos (+ - / % * **)
let numero1 = Number(prompt("Digite o primeiro Número"));
let operador = prompt("Digite o operador aritimético");
let numero2 = Number(prompt("Digite o primeiro Número"));
let resultado;
switch (operador) {
    case "+":
        resultado = numero1 + numero2;
        break;
    case "-":
        resultado = numero1 - numero2;
        break;
    case "/":
        if (numero2 === 0) {
            resultado = "Erro: Não existe divisão por zero!";
        } else {
            resultado = numero1 / numero2;
        }
         break;
    case "%":
        if (numero2 === 0) {
            resultado = "Erro: Não existe divisão por zero!";
        } else {
            resultado = numero1 % numero2;
        }
        break;
    case "*":
        if (numero2 === 0) {
            resultado = "Erro: Não existe multiplicação por zero!";
        } else {
            resultado = numero1 * numero2;
        }
        break;
    case "**":
        if (numero2 === 0) {
            resultado = "Erro: Não existe potenciação por zero!";
        } else {
            resultado = numero1 ** numero2;
        }
        break;
    case "Raiz":
        resultado = numero1 ** (1/numero2);
        break;
}
console.log (resultado);