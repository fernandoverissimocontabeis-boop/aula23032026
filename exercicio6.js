let valor = 1000;
let percentualdesconto = 10;

let valordesconto = (percentualdesconto/100)*valor;
let valorliquido = (valor-valordesconto);
console.log("Valor Original R$ " + valor +
            " Valor Desconto R$ " + valordesconto +
            " Valor Final R$ "+ valorliquido);