//faça um programa que receba a idade do usuario, enquanto a 
//responda do usuario for menor que 18 anos continue a solicitar a 
//idade e mostre uma mensagem quando a idade do usuario for
//maior que 18

let informesuaidade = parseInt(prompt("Qual é a sua idade ?"))

while (informesuaidade !== 18) {

    informesuaidade =parseInt(prompt("Qual é asua idade"))

}

if(informesuaidade >= 18){

alert("Você é maior de 18 anos !")
}
