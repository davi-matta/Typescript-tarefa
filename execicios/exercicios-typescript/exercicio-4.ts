interface Usuario {
    nome:string;
    email: string;

    infoUsuario(): string;
}

const talUsuario: Usuario ={
    nome: "Davi",
    email: "davialmeidamatta@gmail.com",

    infoUsuario() {
        return `Nome: ${this.nome} - Email: ${this.email}`
    }
}

console.log(talUsuario.infoUsuario());


