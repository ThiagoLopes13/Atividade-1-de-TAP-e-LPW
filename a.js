//a) Elaborar um programa que leia um número. Calcule e informe os seus
//vizinhos, ou seja, o número anterior e posterior.
//Exemplo:
//Número: 15
//Vizinhos: 14 e 16

let numero = Number(prompt("Digite um número"))
let anterior = numero-1
let posterior = numero+1


alert ("Número: " + numero+
"\nVizinhos: " + anterior + " e " + posterior)