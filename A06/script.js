/* Função principal de validação que vai ser chamada pelo evento oninput do HTML */


function validarEmail () {

    //Passo 1: capturar os elementos do DOM (tela)
    //cria uma variavel chamada emeilInput, acessa o documento .html e pega o elemento pelo id "email"
    const emailInput = document.getElementById('email')
    const mensagemErro = document.getElementById('mensagemErro')
    const btnEnviar = document.getElementById('btnEnviar')

    //Passo 2: verificar o valor a ser validado
    const email = emailInput.value.trim() //.trim() remove espaços em branco

    //validação pra verificar se o formato de email está correto (@email.com)
    //regex -> expressão regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValido = false; //todo endereço de email que for digitado, vai ser invalido
    //até que a validação acuse que ele é válido

};