/* Trabalhando com métodos de console */


/*

import readline  from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Qual seu nome? ', (nome) => {
    console.log(`Olá, ${nome}!`);

    rl.question('Quantos anos você tem? ', (idade) => {
        console.log(`${nome}, você tem ${idade} anos.`);

        rl.close();
    });
});

*/

/* Usando p let -> respeita o escopo do bloco*/
/*
if (true) {
    let nome = 'Beatriz'
    console.log(nome);
}

console.log(nome)
*/

/* Usando var -> não respeita o escopo do bloco */
/*
if (true) {
    var nome = 'JavaScript'
    console.log(nome);
}

console.log(nome)
*/

/* Exemplo 3 -> dentro de um for */
/*
for (let i = 0; i < 3; i++ ){
    console.log("Dentro do for: ", i)
}
*/

/* IF ELSE */

let idade = 26

if (idade < 12) {
    console.log("Criança")
} else if (idade < 18) {
    console.log("Adolescente")
} else {
    console.log("Adulto")
}
