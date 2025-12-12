//DOm ;e a arvore/fluxo do meu document HTML
//Ele serve para que o JS consiga manipular (visualizar, editar, criar e excluir)
//O DOM eke torna os elementos HTMl em objetos para que o JS consiga acessar de fato

let elementoBody = document.getElementsByName("body");

console.log(elementoBody);

//acessar pela tag h1
let elementoH1 = document.getElementsByTagName("h1")

//acessando o elemento pela sua posição

console.log(elementoH1[0].textContent = "a");



//exibe o id tecnica


//exibe os elementos que possuem a class jogador


//exibe o item 4 dos elementos que possuem jogador

//muda o texto do conteudo do item da 3 posicao dos elementos que possuem a class jogador 
//exibe o id tecnica

let LeandraElemento = document.getElementById("tecnica");

console.log(LeandraElemento);

//exibe os elementos que possuem a class jogador
let JogadoresElemento = document.getElementsByClassName("Jogadores");
console.log(JogadoresElemento);

let exibeClass = document.getElementsByClassName("jogador")

console.log(exibeClass[3]);

//muda o texto do conteudo do item da 3 posicao dos elementos que possuem a class jogador

exibeClass[3].textContent = "Macarrão"

//mudar a estilizacao de um elemento
exibeId.style.color = "red";
exibeId.style.fontSize = "20px";


///muda a cor da fonte do item da 3 posicao dos elementos que possuem a class jogador
exibeClass[3].style.color = "blue";