//Processador de lista de comptras com cancelamento.
// let produto = 0;
// let total = 0;
// let precoProduto = 0;
// while (true) {
//     let entradaCompra = prompt(`Produto: ${produto+1} Digite o preço do produto ou Fim para finalizar`);
//     if (entradaCompra.toLowerCase() === "Fim") {
//         break;
//     }
//     precoProduto = parseFloat(entradaCompra);
//     if (isNaN(precoProduto) || precoProduto < 0) {
//         console.log("Preço Inválido!");
//         continue;
//     }
//     total = total + precoProduto;
//     produto++;
//     console.log(`Subtotal ${produto} produtos: R$${total.toFixed(2)}`);
// }
// console.log(`Total final da compra: R$${total.toFixed(2)} Foram comprados ${produto} produtos`);

// EXERCICIOS: BREAK E CONTINUE

// 1) Exiba os números de 1 a 100, pulando múltiplos de 4 (Continue) e parando no primeiro múltiplo de 17 maior que 50 (Break).
// let i;
// for (i = 1; i <= 100; i++) {
//    if (i % 4 === 0) {
//     continue
//     } else if (i % 17 === 0 && i > 50) {
//         break;
//     }
//     console.log(i);
// }
// console.log(i);

// 2) Filtro de notas: leia 10 notas com for. Use continue para ignorar notas inválidas (< 0 ou > 10) e calcule a média apenas das válidas.
// let i;
// let soma = 0;
// let contadorNotas = 0;
// let media = 0
// for (i = 1; i <= 10; i++) {
//     let nota = Number(prompt("Digite a sua nota!"));
//     if (nota < 0 || nota > 10) {
//         console.log("Nota Inválida");
//         continue;
//     }
//     soma = soma + nota;
//     contadorNotas++;
// }
// media = soma / contadorNotas;
// console.log(`A média é ${media}`);