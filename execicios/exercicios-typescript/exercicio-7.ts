interface RespostaApi<T> {
    dados: T;
    sucesso: boolean;
};


const dadosS: RespostaApi <string>= {
    dados: "Ok",
    sucesso: true

};

console.log(dadosS);

const dadosN: RespostaApi <number[]>= {
    dados: [1,2,3],
    sucesso: false
};

console.log(dadosN);