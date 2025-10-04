let n1 = 5
let n2 = 10
let operacao
let opcao = 2

switch (opcao) {
    case 1:
        operacao = n1 + n2
        console.log(operacao)
        break;
    case 2:
        operacao = n1 - n2
        console.log(operacao)
        break;
    case 3:
        operacao = n1 * n2
        console.log(operacao)
        break;
    case 4:
        operacao = n1 / n2
        console.log(operacao)
        break;

    default: console.log("Opção Inválida")
        break;
}