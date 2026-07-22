function retornarElementoT <T>(array:T[], index: number): T{
    return array[index];


}

const resultadoN = retornarElementoT ([10, 20, 30], 1);
console.log ("Resultado números", resultadoN);

const resultadoS = retornarElementoT(["a", "b", "c"], 0);
console.log("Resultado com strings:", resultadoS); 
