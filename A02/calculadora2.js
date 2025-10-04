import readline  from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let n1
let n2
let operacao
let opcao



rl.question('Digite o primeiro Número: ', function(n1) {
    n1 = Number(n1);
    
    rl.question('Digite o segundo Número: ', function(n2) {
        n2 = Number(n2);
        
        rl.question('Digite a Operação: [Opção = 1. +], [Opção = 2. -], [Opção = 3. *], [Opção = 4. /] ', function(opcao) {
            opcao = Number(opcao);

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


            rl.close();    

        })
    })
})