// let = 0;
// while (i <= 10) {
//     console.log(i);
//     i++
// }
// Crie um menu, opção: 1-Saudação. 2-Data, 0-Encerra
// let opcao = -1;
// while (opcao !== 0) {
//     opcao = Number(prompt(`Digite a opção: 1-Saudação, 2-Data, 0-Encerra`))
//     if (opcao === 1) {
//         console.log ("Olá Mundo");
//     } else if (opcao === 2) {
//         console.log (new Date().toLocaleDateString('pt-BR'));
//     } else if (opcao !== 0) {
//         console.log ("Opção Inválida!");
//     }
// }

// Faça um um programa que informe o saldo inicial, realize saques.
// Critério de Parada é saldo menor ou igual a zer.
// let saldo = 1000;
// while(saldo >= 0) {
//     let saque = Number(prompt(`Saldo: ${saldo.toFixed(2)} Digite um valor para saque`));
//     if (saque = 0) {
//         console.log("Saldo inválido");
//     } else if (saque > saldo) {
//         console.log("Saque Insufuciente");
//     } else {
//         saldo = saldo - saque;
//         console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
//     }
// }
// console.log("Saldo zerado. Conta encerrado");

// Adivinhar o número secreto
// const numeroSecreto = Math.floor(Math.random() * 100) + 1;
// let chute = 0;
// let tentativas = 0;
// while(numeroSecreto !== chute) {
//     chute = Number(prompt("Advinhe o número de 1 até 100"));
//     tentativas++;
//     if (chute < numeroSecreto) {
//         console.log("Número muito abaixo");
//         alert("Número muito abaixo");
//     } else if (chute > numeroSecreto) {
//         console.log("Número muito alto");
//         alert("Número muito alto");
//     }
// }
// console.log ("Acertou em", tentativas, "tentativas");
// console.log (`Número secreto é: ${numeroSecreto}`);

// EXERCÍCIOS WHILE

// 1) sitema de depósitos: começe com saldo zero, peça depósitos enquanto o saldo for menor que R$ 5000. Exiba o saldo final e quantos depósitos foram feios.
// let saldo = Number(prompt("Qual o seu saldo atual!"))
// let contadorDepositos = 0;
// while(saldo <= 5000) {
//     let deposito = Number(prompt(`Quanto você quer depositar? Saldo maximo = R$5.000. Saldo atual: ${saldo}`));
//     if (deposito <= 5000) {
//         saldo = saldo + deposito;
//         console.log ("Depósito efetuado com sucesso!");
//         console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`)
//     } else if (deposito > 5000) {
//         console.log ("Depósito ultrapassando limite!")
//     } else if (deposito === 0) {
//         console.log ("Depósito Inválido!")
//         contadorDepoitos++;
//     }
// }
// console.log ("Saldo ultrapassando o limite, cuidado!");
// console.log (`Foram realizados ${contadorDepositos} depósitos`);

// 2) Implemente o jogo da adivinhação, mas com .limite de 7 tentativas. Se errar todas, exiba "Game Over! o número era X"
// const numeroSecreto = Math.floor(Math.random() * 100) + 1;
// let chute = 0;
// let tentativas = 0;
// while(numeroSecreto !== chute || tentativas < 7) {
//     chute = Number(prompt("Advinhe o número de 1 até 100!"));
//     tentativas++;
//     if (chute < numeroSecreto) {
//         console.log("Número muito abaixo!");
//         alert("Número muito abaixo!");
//     } else if (chute > numeroSecreto) {
//         console.log("Número muito alto!");
//         alert("Número muito alto");
//     }
// }
// console.log ("Você tentou", tentativas,"vezes!");
// console.log (`Número secreto é: ${numeroSecreto}!`);
// alert ("Você tentou", tentativas,"!");
// alert (`Número secreto é: ${numeroSecreto}!`);
// console.log ("Game Over!");
// alert ("Game Over");

// 3) Crie um menu com while: 1-Celsius para Fahrenheit, 2-Fahrenheit para Celsius, 0-Sair. Repita ate o usuário digitar 0.
// let opcao = -1;
// while(opcao !== 0){
//     let = temperaturaAtual;
//     let = temperatura = Number(prompt("Digite a temperatura"));
//     opcao = Number(prompt(`Digite a opção para a conversão:
//     1- De Celsius para Fahrenheit /n
//     2- De Fahrenheit para Celsius /n
//     0- Sair /n`));
//     if (opcao === 1) {
//         temperaturaAtual = temperatura * 1.8 + 32;
//     } else if (opcao === 2) {
//         temperaturaAtual = (temperatura - 32) / 1.8;
//     }else if (opcao !== 0) {
//         temperaturaAtual = "Opção Inválida";
//     }
//     console.log("A Temperatura atual é", temperaturaAtual);
// }
