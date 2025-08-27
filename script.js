let tamanhoFonte = 16;

function alterarFonte(valor) {
    tamanhoFonte += valor;
    document.body.style.fontSize = tamanhoFonte + "px";
}

function toggleContraste() {
    document.body.classList.toggle("alto-contraste");
}
