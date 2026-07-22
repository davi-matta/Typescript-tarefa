type StatusRequisicao = "Sucesso" | "Erro" | "Carregando";

function mostrarMensagemStatus (status: StatusRequisicao): void{
    if (status === "Sucesso") {
        console.log("Requisição bem sucedida");
    } else if (status === "Erro") {
        console.log("Ocorreu um erro na requisição");
    } else if (status === "Carregando"){
        console.log("Carregando dados");
    }
}
mostrarMensagemStatus("Sucesso");
mostrarMensagemStatus("Erro");
mostrarMensagemStatus("Carregando");

