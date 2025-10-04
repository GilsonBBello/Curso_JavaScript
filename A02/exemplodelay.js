function delay(ms) {
    // cria uma rotina que fica "resolvendo" algo, nesse caso, fica esperando milisegundos definidos pelo usuário e exibe o conteúdo no console
    return new Promise(resolve => setTimeout(resolve, ms));
}


let i = 1

while (i <= 5){
    console.log(i); // escreve o número na tela
    i++
    await delay(1000)
}