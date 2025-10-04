/*
// Definir as informações do sistema
let id = "admin"
let senha = "admin123"

// Definir as informações inseridas pelo usuario

let idUsuario = "admin"
let senhaUsuario = "admin123"

// Verificaçõe de login

if (id == idUsuario && senha == senhaUsuario) {
    console.log("Usuário logado com sucesso.")
} else {
    console.log("Usuário ou senha incorretos.")
}

*/

// Switch case

let codigo = 105;

switch (codigo) {
    case 980: console.log("Kindle")
        break;
    case 332: console.log("BYD Dolphin Mini")
        break;   
    case 105: console.log("Aspirador robô")
        break;
    default: console.log("Item não encontrado. :(")
        break;
}