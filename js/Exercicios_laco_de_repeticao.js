// 1. Contagem progressiva
//     - Faça um programa que imprima na tela os números de 1 a 20, um abaixo do outro.
//     - Depois modifique o programa para que ele mostre os números um ao lado do outro utilize o `\t`.
// let i;
// let resultado = "";
// for (i = 0; i <= 20; i++) {
//     resultado += i + "\t";
// }
// console.log (resultado);

// 2. Contagem regressiva
//     - Faça programa que imprima na tela a contagem regressiva de 10 até 1, um abaixo do outro.
// let i;
// for (i = 10; i >= 0; i--) {
//     console.log(`${i}`);
// }

// 3. Tabuada
//     - Desenvolva um programa que mostre a tabuada do número 5.
//     - Considere que a tabuada vai do `0 x 5` ao `10 x 5`.
// let i;
// for (i = 0; i <= 10; i++) {
//     console.log (i * 5);
// }

// 4. **Loja de R$ 1,99 do seu Manoel Joaquim**
//     - O Sr. Manoel Joaquim possui uma grande loja de artigos de R$ 1,99, com cerca de 10 caixas.
// Para agilizar o cálculo de quanto cada cliente deve pagar ele desenvolveu um tabela que contém o número de itens que o cliente comprou e ao lado o valor da conta.
// Desta forma a atendente do caixa precisa apenas contar quantos itens o cliente está levando e olhar na tabela de preços. Você foi contratado para desenvolver
// o programa que monta esta tabela de preços, que conterá os preços de 1 até 50 produtos, conforme o exemplo abaixo:
//         - `Lojas Quase Dois - Tabela de preços
//         1 - R$ 1.99
//         2 - R$ 3.98
//         ...
//         50 - R$ 99.50`
// let i;
// let preco = 1.99;
// for (i = 1; i <= 50; i++) {
//     console.log (i,"-",preco * i);
// }

// 5. Simulador de Caixa de Supermercado Simples
//     - Peça ao usuário o preço de vários produtos.
//     - Calcule e exiba o total da compra.
//     - O programa deve fechar apenas quando o usuário digitar `-1`;
// let total = 0
// while (true) {
//     let preco = Number(prompt("Digite o preco de vários produtos, caso queira encerrar digite -1"));
//     if ( preco === -1) {
//         console.log ("Compras encerradas");
//         break;
//     }
//     total += preco;
// }
// console.log ("O total das compras é de",total);

//                                                                EXERCICIOS PARA A PROVA

//                                                                         FÁCIL

// 1. Implemente em JavaScript um programa que exiba no console os números inteiros de 1 a 15, um por linha, utilizando console.log().
// let i;
// for (i = 1; i <= 15; i++) {
//     console.log(`${i}`);
// }

// 2. Implemente em JavaScript um programa que exiba no console os números de 10 até 1, em ordem decrescente, um por linha, utilizando console.log().
// let i;
// for (i = 10; i >= 1; i--) {
//     console.log(`${i}`);
// }

// 3. Implemente em JavaScript um programa que some os valores das 10 vendas (de 1 a 10) e exiba o faturamento total com console.log().
// let i;
// let total = 0;
// for (i = 1; i <= 10; i++){
//     total = total + i
//     console.log(i,"R$")
// }
// console.log("O total das compras foi de",total);

// 4. Implemente em JavaScript um programa que, 
// a partir de um número armazenado em uma variável (por exemplo, 7), 
// exiba sua tabuada de 1 a 10 no formato "7 x 1 = 7", utilizando console.log().
// let i;
// for (i = 0; i <= 10; i++) {
//     console.log (i * 7);
// }

// 5. Implemente em JavaScript um programa que exiba no console os percentuais de progresso de 0 a 100, de 10 em 10, utilizando console.log().
// let i;
// for (i = 0; i <= 100; i += 10) {
//     console.log(i)
// }

//  6. Implemente em JavaScript um programa que, partindo de 0% e somando 2% a cada repetição,
//  conte e exiba quantos minutos são necessários para o valor atingir ou ultrapassar 100%, utilizando console.log().
// let i;
// let tempo = 0;
// for (i = 0; i < 100; i += 2) {
//     console.log (i,"%");
//     tempo = tempo + 1;
// }
// console.log ("Demorou",tempo,"minutos");

// 7.  Implemente em JavaScript um programa que percorra os números de 1 a 20 e exiba, para cada um, se a senha é "par" ou "ímpar", utilizando console.log().
// let i;
// for (i = 1; i <= 20; i++){
//     if (i % 2 === 0) {
//         console.log(i,"-","Número par");
//     } else {
//         console.log(i,"-","Número ímpar");
//     }
// }

// 8.  Implemente em JavaScript um programa que exiba no console todos os números de 1 a 30, exceto os múltiplos de 5, utilizando console.log().
// let i;
// for (i = 1; i <= 30; i++) {
//     if (i % 5 === 0) {
//         continue;
//     }
// console.log(i);
// }
//                                                                   MÉDIO

// 9.  Implemente em JavaScript um programa que percorra os números de 1 a 50, some apenas os pares e exiba o total ao final com console.log().
// let i;
// let total = 0;
// for (i = 1; i <= 50; i++){
//     if(i % 2 === 0) {
//         total = total + i;
//     }
//     console.log(i)
// }
// console.log("O total dos números pares foi de:",total);

// 10.  Implemente em JavaScript um programa que percorra os números a partir de 1 e interrompa o processo ao encontrar o primeiro múltiplo de 7,
//  exibindo esse número com console.log().
// let i;
// for (i = 1; i <= 100; i++){
//     if (i % 7 === 0){
//         console.log("O primeiro múltiplo de 7 é:",i);
//         break;
//     }
// }

// 11.  Implemente em JavaScript um programa que solicite a senha ao usuário (utilizando prompt()) por até 3 tentativas,
//encerre a verificação caso a senha correta seja informada e exiba ao final se o acesso foi liberado ou bloqueado, utilizando console.log().
// let senhaCorreta = 1234;
// let senha = Number(prompt("Confirme sua senha!"));
// let tentativas = 0;
// while(senhaCorreta !== senha && tentativas < 3) {
//     tentativas++;
//     if (tentativas > 3){
//         console.log("Você tentou muitas vezes!");
//         console.log("Acesso bloqueado!");
//         break;
//     } else if (senha === senhaCorreta) {
//         console.log("Acesso liberado!");
//     }
//     senha = Number(prompt("Senha incorreta. Tente novamente:"));
// }

// 12. Implemente em JavaScript um programa que leia 5 notas (utilizando prompt()), some-as e exiba a média final com console.log().
// let quantidade = 0
// let media = 0
// let soma = 0
// while(quantidade < 5) {
//     let nota = Number(prompt("Digite sua nota!"));
//     quantidade++
//     if (nota < 0){
//         console.log("Nota Inválida");
//     }
//     soma += nota
// }
// media = soma / 5;
// console.log("A sua média foi de:",media);

// 16. Implemente em JavaScript um programa que some pacotes de 75 kg repetidamente,
//interrompa o carregamento antes de ultrapassar 1000 kg e exiba a quantidade de pacotes e o peso total com console.log().
// let pesoTotal = 0;
// let quantidadePacotes = 0;
// while (pesoTotal += 75 <= 1000){
//     if(pesoTotal > 1000){
//         break;
//     }
//     pesoTotal += 75;
//     quantidadePacotes++;
// }
// console.log("Foram precisos", quantidadePacotes);
// console.log("E teve",pesoTotal,"Kg");

// 19 Implemente em JavaScript um programa que, partindo de R$ 1.000,00 e aplicando 1% de rendimento por repetição,
// conte e exiba quantos meses são necessários para o saldo atingir ou ultrapassar R$ 2.000,00, utilizando console.log().
// let saldo = 1000;
// let meses = 0;
// while (saldo < 2000) {
//     saldo = saldo * 1.01;
//     meses++;
// }
// console.log("Meses necessários:", meses);
// console.log("Saldo final: R$", saldo.toFixed(2));

// 20. Implemente em JavaScript um programa que leia temperaturas informadas pelo usuário (utilizando prompt()),
//ignore as leituras negativas e interrompa o processo ao registrar um valor maior ou igual a 90, exibindo uma mensagem de alerta com console.log().
// while (true) {
//     let temperatura = Number(prompt("Digite a temperatura:"));
//     if (temperatura < 0) {
//         continue;
//     }
//     if (temperatura >= 90) {
//         console.log("ALERTA! Temperatura crítica.");
//         break;
//     }
// }
