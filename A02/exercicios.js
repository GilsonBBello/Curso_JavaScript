import readline  from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let p1
let p2
let p3
let p4
let media

rl.question('Digite a Nota 1? ', (p1) => {
    p1 = Number(p1);
    
    rl.question('Digite a Nota 2? ', (p2) => {
        p2 = Number(p2);
        
        rl.question('Digite a Nota 3? ', (p3) => {
            p3 = Number(p3);
            
            rl.question('Digite a Nota 4? ', (p4) => {
                p4 = Number(p4);
                

                media = (p1 + p2 + p3 + p4) / 4
                console.log(media)

                if (media < 6) {
                    console.log("\nAluno(a) Reprovado!")
                } else {
                    console.log("\nAluno(a) Aprovado!")
                }
               
                rl.close();   
            })   
        })
    })   
})

