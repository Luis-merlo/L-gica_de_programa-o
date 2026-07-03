// IF

// 1) Solicite a idade do usuário e informe se ele é maior de idade ou não.
// let idade = Number(prompt("Qual é a sua idade?"));
// if (idade >= 18) {
//     console.log ("Você tem",idade,"anos!");
//     console.log ("Parabéns você é Maior de idade!");
// } else {
//     console.log ("Você tem",idade,"anos!");
//     console.log ("Parabéns você é Menor de idade!");
// }
// console.log ("Fim do Programa!");

// 2) Peça um número ao usuário e informe se ele é positivo ou negativo.
// let N = Number(prompt("Digite um número"));
// if (N > 0) {
//     console.log ("Esse número é Positivo!");
// } else {
//     console.log ("Esse número é Negativo!");
// }
// console.log ("Fim do Programa!");

// 3) Peça dois números e mostre o maior deles.
// let N1 = Number(prompt("Digite o primeiro número!"));
// let N2 = Number(prompt("Digite o segundo número!"));
// if (N1 > N2) {
//     console.log ("O número",N1,"é maior!");
// } else {
//     console.log ("O número",N2,"é maior!");
// }
// console.log ("Fim do Programa!");

// 4) Faça um Programa que verifique se uma letra digitada é "F" ou "M". Conforme a letra escrever: F - Feminino M - Masculino.
// let sexo = (prompt("Digite 'M' para Masculino e 'F' para Feminino"));
// if (sexo === "M") {
//     console.log ("Bem-Vindo!");
// } else if (sexo === "F") {
//     console.log ("Bem-Vinda!");
// } else {
//     console.log ("Letra Inválida");
// }
// console.log ("Fim do Programa!");

// 5) Faça um Programa que pergunte em que turno você estuda. Peça para digitar M-matutino ou V-Vespertino ou N- Noturno.
// Imprima a mensagem "Bom Dia!", "Boa Tarde!" ou "Boa Noite!" ou "Valor Inválido!", conforme o caso.
// let turno = (prompt("Em que turno você estuda? M-Matutino V-Vespertino N-Norturno"));
// if (turno === "M") {
//     console.log ("Você estuda no Matutino! Eba!");
// } else if (turno === "V") {
//     console.log ("Você estuda no Vespertino! Eba!"); 
// } else if (turno === "N") {
//     console.log ("Você estuda no Noturno! Eba!");
// } else {
//     console.log ("Letra Inválida");
// }
// console.log ("Fim do Programa!");

// 6) Faça um programa que receba um número inteiro e verifique se este número é par ou ímpar.
// let N = Number(prompt("Digite um Número"));
// let R = N % 2;
// if (R === 0) {
//     console.log ("Número Par!");
// } else {
//     console.log ("Número Ímpar!");
// }
// console.log ("Fim do Programa!");

// 7) Peça um número de 1 a 7 e informe o dia da semana correspondente.
// let N = Number(prompt("Digite um número de 1 a 7"));
// if (N === 1) {
//     console.log ("Domingo!");
// } else if (N === 2) {
//     console.log ("Segunda-Feira!");
// } else if (N === 3) {
//     console.log ("Terça-Feira!");
// } else if (N === 4) {
//     console.log ("Quarta-Feira!");
// } else if (N === 5) {
//     console.log ("Quinta-Feira!");
// } else if (N === 6) {
//     console.log ("Sexta-Feira!");
// } else if (N === 7) {
//     console.log ("Sábado!");
// } else {
//     console.log ("Número Inválido!");
// }
// console.log ("Fim do Programa!");

// 8) Peça um número de 1 a 12 e mostre o nome do mês correspondente.
// let N = Number(prompt("Digite um número de 1 a 12 e irá aparecer o mês correspondente!"));
// if (N === 1) {
//     console.log ("Janeiro!");
// } else if (N === 2) {
//     console.log ("Fevereiro!");
// } else if (N === 3) {
//     console.log ("Março!");
// } else if (N === 4) {
//     console.log ("Abril!");
// } else if (N === 5) {
//     console.log ("Maio!");
// } else if (N === 6) {
//     console.log ("Junho!");
// } else if (N === 7) {
//     console.log ("Julho!");
// } else if (N === 8) {
//     console.log ("Agosto!");
// } else if (N === 9) {
//     console.log ("Setembro!");
// } else if (N === 10) {
//     console.log ("Outubro!");
// } else if (N === 11) {
//     console.log ("Novembro!");
// } else if (N === 12) {
//     console.log ("Dezembro!");
// } else {
//     console.log ("Número Inválido!");
// }
//  console.log ("Fim do Programa!");

// 9) Desenvolva um programa que peça o número de um mês (1 a 12)
// e informe a qual estação do ano ele pertence (considere o hemisfério sul).
let N = Number(prompt("Digite um número de 1 a 12 para escolher o mês correspondente e ver a sua estação do ano!"));
if (N === 1) {
        console.log ("Verão!");
} else if (N === 2) {
    console.log ("Verão!");
} else if (N === 3) {
    console.log ("Outono!");
} else if (N === 4) {
    console.log ("Outono!");
} else if (N === 5) {
    console.log ("Outono!");
} else if (N === 6) {
    console.log ("Inverno!");
} else if (N === 7) {
    console.log ("Inverno!");
} else if (N === 8) {
    console.log ("Inverno!");
} else if (N === 9) {
    console.log ("Primavera!");
} else if (N === 10) {
    console.log ("Primavera!");
} else if (N === 11) {
    console.log ("Primavera!");
} else if (N === 12) {
    console.log ("Verão!");
} else {
    console.log ("Número Inválido!");
}
//OPERADOR TERNÁRIO

// 1) Crie um programa que lê o sexo do usuário ('M' ou 'F') e exibe a saudação correta: 'Bem-vindo' ou 'Bem-vinda'. 
// let sexo = (prompt("Digie 'M' para Masculino e 'F' para Feminino"));
// let status = (sexo === "M")? "Bem-Vindo" : (sexo === "F")? "Bem-Vinda" : "Letra Inválida";
// console.log (status);