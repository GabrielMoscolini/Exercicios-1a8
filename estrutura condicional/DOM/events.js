//eventos estao interacoes do usuario com o web site e tambem
//comportamentos do web site

let elementoBtn = document.getElementById("btn");
let novoElemento = document.createAttribute("a")
novoElemento.textContent = "link";
novoElemento.href = "https://www.youtube.com/watch?v=qeO5EBBCPm0&list=RDqeO5EBBCPm0&start_radio=1";

elementoBtn.addEventListener("click", ()=> {
    // alert("voce clicou no botao")

    document.body.appendChild(novoElemento);
    // document.body.removeChild(elementoIdLeandra)
    // console.log(document.body.children);

    document.body.children[1].removeChild(elementoIdLeandra )
})
