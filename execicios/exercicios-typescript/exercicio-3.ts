interface Livro{
    titulo: string;
    autor: string;
    anoPublicado: number;
    
}


function resumirLivro(livro: Livro): string {
    return `O livro ${livro.titulo} foi escrito por ${livro.autor} em ${livro.anoPublicado}`
};

const meuLivro: Livro = {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    anoPublicado: 1899
};

console.log(resumirLivro(meuLivro))