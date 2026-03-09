//c) Elaborar um programa para uma loja, o qual leia o preço de um produto e
//informe as opções de pagamento da loja. Calcule e informe o valor para
//pagamento à vista com 10% de desconto e o valor em 3x.
//Exemplo:
//Preço R$: 60.00
//À Vista R$: 54.00
//Ou 3x de R$: 20.00

let preco = Number(prompt("Preço do produto"))

let valorVista = preco * 0.9
let valorParcela = preco / 3

alert("Preço R$: " + preco +
 "\nÁ vista R$: " + valorVista + 
 "\nOu 3x de R$: " + valorParcela)