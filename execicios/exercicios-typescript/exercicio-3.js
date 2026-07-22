"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function resumirLivro(livro) {
    return `O livro ${livro.titulo} foi escrito por ${livro.autor} em ${livro.anoPublicado}`;
}
;
const meuLivro = {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    anoPublicado: 1899
};
console.log(resumirLivro(meuLivro));
//# sourceMappingURL=exercicio-3.js.map