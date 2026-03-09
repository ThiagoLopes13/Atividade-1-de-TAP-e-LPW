//b) Elaborar um programa para uma pizzaria, o qual leia o valor total de
//uma conta e quantos clientes vão pagá-la. Calcule e informe o valor a ser
//pago por cliente.
//Exemplo:
//Valor da Conta R$: 90.00
//Número de Clientes: 3
//Valor por Cliente R$: 30.00

let ValorConta = Number(prompt("Valor da conta"))
let NumCliente = Number(prompt("Numero de cliente"))
let ValorPorCliente = ValorConta / NumCliente

alert("Valor da Conta R$: " + ValorConta + 
"\nNúmero de Clientes: " + NumCliente +
"\nValor por Cliente R$: " +ValorPorCliente)