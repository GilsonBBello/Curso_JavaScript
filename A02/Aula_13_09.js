import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let p1
let p2
let p3
let p4
let faltas
let chfaltas
let chTotal
let media 

rl.question('Digite a Nota 1? ', function (p1) {
    p1 = Number(p1);

    rl.question('Digite a Nota 2? ', function (p2) {
        p2 = Number(p2);

        rl.question('Digite a Nota 3? ', function (p3) {
            p3 = Number(p3);

            rl.question('Digite a Nota 4? ', function (p4) {
                p4 = Number(p4);

                rl.question('Digite a carga horaria do curso em horas: ', function (chTotal) {
                    chTotal = Number(chTotal);

                    rl.question('Digite a quantidade de faltas ', function (chfaltas) {
                        chfaltas = Number(chfaltas);

                        faltas = (chfaltas / chTotal) * 100

                        let media = (p1 + p2 + p3 + p4) / 4

                        if (faltas >= 25){
                            console.log("Reprovado por falta")
                        } else if (media >= 6) {
                            console.log("APROVADO", media)
                        } else {
                            console.log("REPROVADO", media)
                        }

                        rl.close();

                    })
                })
            })
        })

    })

})


