type Genero = "Masculino" | "Feminino";


interface Pessoa {
    nome: string;
    idade: number;
    genero: Genero;

}

const talPessoa: Pessoa = {
    nome: "Davi",
    idade: 20,
    genero: "Masculino"
}


function apresentarPessoa(pessoa:Pessoa): string{
    return `${pessoa.nome} tem ${pessoa.idade} anos e se identifica como ${pessoa.genero}`;

}

console.log (apresentarPessoa(talPessoa));