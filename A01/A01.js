/* Como criar variáveis em Javascript 
-> variável é um espaço na memória
-> toda variável precisa de: nome e tipo
sintaxe: let <nome-variável>
*/

/*

let idade // Variável idade criada, mas nenhum valor ou tipo foi passado para variável

let numero = 15 // Variável chamada número com 15 associado -> tipo inteiro (ou int, integer)

let preco = 9.99 // Variável do tipo double (decimal) chamada preco com o valor 9.99

let nome = "JavaScript" // Variável do tipo String (texto) chamada nomo com o valor "JavaScript"

 
Escrever textos no console
*/


// console.log("Hello World! :D");

/* 
Escreva no console, seu nome, idade e locaçização
*/

// let idade = 44

// let nome = "Gilson"

// let localizacao = "São Bernardo do Campo"
/*
console.log(idade)
console.log(nome)
console.log(localizacao)
*/
// console.log(`\nNome: ${nome} \nIdade: ${idade} \nLocalização: ${localizacao}`)






/*
If-else
-> Estrutura condicional: tomar decisões
*/

let idade = 17

if (idade >= 18) {
    console.log(`É maior de idade.`)
} else {
    console.log(`É menor de idade.`)
}


/*
Exercício: desenvolva um código que compare uma nota armazenada
na variável chamada "nota". se for maior ou igual a 5,
o aluno está arprovado, se for menor que 5, está reprovado
*/

/* Vamos permitir que a entrada do usuário seja capturada*/

const readline = require("readline") // Importando módulo que permite ler a entrada do usuário

// configuração para ler os dados do teclado
const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

/* Perguntando a nota*/

rl.question("Digite a nota do aluno: ", function(nota){
    /* Convertendo entrada para número*/

    nota = Number(nota);

if (nota >= 5) {
    console.log(`Nota: ${nota}\nAluno(a) Aprovado!`)
} else {
    console.log(`Nota: ${nota}\nAluno(a) Reprovado!`)
}

rl.close();
})
