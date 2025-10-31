






function calcularprestacoes(juros,meses,prestacao){

    return (1 - (1  + juros ) ** - meses) / juros * prestacao

}


function calculardepositos(deposito,juros,meses){
    return (1 + juros) * (( 1 + juros) **meses - 1 ) / juros * deposito

}



function calcularvalorfuturo(juros,capitalatual,meses){
    return ((1 + juros ) ** meses) * capitalatual



}





function principal(){

    let juros = 2 / 100 
    let capitalatual = 1500
    let meses = 5

    let tipo = 'Prestações Fixas'

    let prestacao = 1500
    let deposito = 1500

    let resultado = 0
  

    if(tipo === 'Valor futuro'){
        resultado = calcularvalorfuturo(juros,capitalatual,meses)
        console.log(`o seu valor é: R$ ${resultado} `)
    }else if(tipo === 'Depósitos Regulares'){
        resultado = calculardepositos(deposito,juros,meses)
        console.log(`O seu valor é : R$ ${resultado.toFixed(2)}`)
    }else if(tipo === 'Prestações Fixas'){
        resultado = calcularprestacoes(juros,meses,prestacao)
        console.log(`O seu valor é: R$ ${resultado.toFixed(2)}`)
    }else{
console.log(`Tipo Inválido!!`)
    }



}

principal()