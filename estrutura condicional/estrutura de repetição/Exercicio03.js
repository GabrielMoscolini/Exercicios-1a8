//fazendo um programa que imprima na tela a tabuada de um número
//qualquer número escolhido de 1 a 10

let tabuadaescolhida = parseInt(prompt("Digite o numero da tabuada desejada: "))

//---TABUADA----
//.  2x1= 2
//   2x2= 4
//.  2x3= 6
//.  2x4= 8

//1 numero dentro da condicao do for - iniciacao - variavel
//2 numero dentro da condicao do for - condição - verifica a volta da variavel
//3 numero dentro da condicao do for incremento - soma as voltas
// i++ igual a i = i+1

console.log(`---TABUADA----${tabuadaescolhida}-----`)
for(let i = 1; i <= 10; i++){
    //.  2x4= 
console.log(tabuadaescolhida + " X " + i + " = " + (tabuadaescolhida * i))
}

