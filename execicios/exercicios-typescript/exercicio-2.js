"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mostrarMensagemStatus(status) {
    if (status === "Sucesso") {
        console.log("Requisição bem sucedida");
    }
    else if (status === "Erro") {
        console.log("Ocorreu um erro na requisição");
    }
    else if (status === "Carregando") {
        console.log("Carregando dados");
    }
}
mostrarMensagemStatus("Sucesso");
mostrarMensagemStatus("Erro");
mostrarMensagemStatus("Carregando");
//# sourceMappingURL=exercicio-2.js.map