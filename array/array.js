let frutas = ["Abacaxi", "morango", "melancia", "uva", "pera"]; //array/lista vazia
                 //0

//length igual a comprimeto, ou seja, a qtd de itens que a lista tem.
console.log("A lisata de frutas tem " + frutas.length + "itens.");

console.log("A primeira fruta é a: " + frutas[0])


//acesse o item 4 da lista e exiba-o no console
console.log("O item 4 da minha lista é: " + frutas [3]);

//exibe todas as frutas do array e com o seu formato
console.log(frutas);

for(let i = 0; i <= frutas.length; i++){
    console.log(frutas[i]);
}

//crie uma lista de tarefas, contendo no max 10 itens
//E exiba cada tarefa

let tarefas = ["Estudar", "Arrumar o quarto", "Lavar a louça", "Fazer o trabalho", "Tomar banho", "Jogar", "Ler um livro", "Organizar a mochila", "Dormir", "Treinar"];

//length igual a comprimento, ou seja, a quantidade de itens que a lista tem.
console.log("A lista de tarefas tem " + tarefas.length + " itens.");

console.log("A primeira tarefa é: " + tarefas[0]);

// acesse o item 4 da lista e exiba-o no console
console.log("A quarta tarefa é: " + tarefas[3]);

//exibe todas as tarefas do array e com o seu formato
console.log(tarefas);

for (let i = 0; i <= tarefas.length; i++) {
    console.log(tarefas[i]);
}