let mercedes = {
    modelo: "G63", //caracteristica - propiedades
    ano: 2025,
    fabricante: "mercedes-benz",
    cor: "Preto fosco",
    acelerar() {//comportamentos - metodo
        console.log("acelerando...vrum...vrum...")
    },
    freiar() {
        console.log("freiando...");
    }
};

console. log(mercedes.modelo);
console. log(mercedes.acelerar());

//Criar um objeto professor Tadeu ou Jonas
//3 propiedades nome, NIF salario
//2 comportaentos atribuirdata e baterponto
//além disso, escolha uma propiedade e mais um comportamento

let professorTadeu = {
    nome: "Tadeu",
    NIF: "123456",
    salario: 6500,
    disciplina: "Lógica de Programação", // propriedade extra

    atribuirData() {
        console.log("Atribuindo data para a atividade...");
    },

    baterPonto() {
        console.log("Professor registrou o ponto!");
    },

    corrigirProvas() { // comportamento extra
        console.log("Corrigindo provas dos alunos...");
    }
};

console.log(professorTadeu.nome);
professorTadeu.baterPonto();
professorTadeu.corrigirProvas();