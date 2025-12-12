// window.alert("eu amo minha namorada")

// window.confirm("Ela é linda!")

//comentario em linha

//*cometario em varias linhas
//  */

// let nome = window.prompt("Qual é o seu nome?")

// window.alert("Bem vindo(a)!" + nome)

// console.log("Apresenta mensagem na tela")


// let numero01 = parseInt(prompt("Digite o primeiro numero"))

// let numero02 = parseInt(("Digite o segundo numero"))

// let soma = numero01 + numero02

// console. log(soma)

// let num01 = parseFloat(prompt("Digite algum numero"))

// let num02 = parseFloat(prompt("Digite algum numero"))

// let resultado = num01 + num02

// console. log(resultado)

// let idade = parseInt(prompt("Quak sua idade"))
// if (idade >=18) {
//     console. log ("Você é maior de idade, da-lhee")
// }
// else{
//     console. log("Você não é maior de idade, baixinho")
// }


let estacoes = prompt("Digite uma estação do ano: ")

switch (estacoes) {
    case "Verão":
        console.log("Muito calor e praia")
        break;

    case "Outono":
        console.log("As folhas caem, no final")
        break;

    case "Inveno":
   console.log("Está muito frio")
        break;

    case "Primavera":
        console.log("Eu vejo flores em Você...")
        break;
    default:
        break;
}