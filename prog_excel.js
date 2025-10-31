



function calcularprestacoes(juros,meses,Valor){

    return (1 - (1  + juros ) ** - meses) / juros * Valor

}


function calculardepositos(Valor,juros,meses){
    return (1 + juros) * (( 1 + juros) **meses - 1 ) / juros * Valor

}



function calcularvalorfuturo(juros,Valor,meses){
    return ((1 + juros ) ** meses) * Valor



}





function principal(){

    let juros = Number(document.getElementById('juros').value) / 100
    let meses = Number(document.getElementById('Meses').value)
    let tipo = (document.getElementById('tipo').value)
    let Valor = Number(document.getElementById('Valor').value)

    let resultado = 0
  

    if(tipo === 'Valor Futuro de Capital'){
        resultado = calcularvalorfuturo(juros,Valor,meses)
        resposta.innerHTML = ``
        resposta.innerHTML += `O seu Valor é: R$ ${resultado.toFixed(2)}`
    }else if(tipo === 'Aplicação com Depósitos Regulares'){
        resultado = calculardepositos(Valor,juros,meses)
        resposta.innerHTML = ``
        resposta.innerHTML += `O seu Valor é: R$ ${resultado.toFixed(2)}`
    }else if(tipo === 'Financiamento com Prestações Fixas'){
        resultado = calcularprestacoes(juros,meses,Valor)
        resposta.innerHTML = ``
        resposta.innerHTML += `O seu Valor é: R$ ${resultado.toFixed(2)}`
    }else{
 resposta.innerHTML = ``
        resposta.innerHTML += `Tipo Inválido!!`
    }



}

