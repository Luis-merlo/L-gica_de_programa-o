let i;
console.log ("Incremento");
for (i = 0; i <= 5; i++){
    console.log ("Iteração: ", i);
}
console.log ("Decremento");
for (i = 5 ; i >= 0 ; i--){
    console.log ("Iteração: ", i);
}
console.log ("Números Pares 0 até 100");
for (i = 0; i <= 100; i += 2){
    console.log(i);
}
// OU
for (i = 0; i <= 100; i++){
    if (i % 2 === 0){
        console.log (i);
    }
}
console.log("Tabuada do 7");
let numero = 7;
let resultado;
for (i = 0; i <= 10; i++) {
    resultado = numero * i;
    console.log (numero, "x", i, "=", resultado);
}
console.log ("Fatorial 1 ate o infinito");
let n = 10;
let fatorial;
for (i = 0; i <= n; i++) {
    fatorial = fatorial * i;
}
console.log (`Fatorial de ${n} = ${fatorial}`);
console.log ("Soma e Média de n Números");
let num = 3;
let soma = 0;
let media = 0;
for (i = 1; i <= num; i++){
    let valor = Number(prompt(`Digite o ${i}º número:`));
    soma += valor;
}
media = soma / num;
console.log (`O resultado da soma é: ${soma}`);
console.log (`A média é ${media.toFixed(2)}`);
