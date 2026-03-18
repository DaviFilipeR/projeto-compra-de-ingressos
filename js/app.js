function comprar() {
    let tipoIngresso = document.getElementById("tipo-ingresso").value;
    let quantidade = parseInt(document.getElementById("qtd").value);

    if (quantidade <= 0) {
        alert("Por favor, insira uma quantidade válida de ingressos.");
        return;
    }

    if (tipoIngresso == "pista") {
        comprarPista(quantidade);
    } else if (tipoIngresso == "superior"){
        comprarSuperior(quantidade);
    } else if (tipoIngresso == "inferior"){
        comprarInferior(quantidade);
    }

    document.getElementById("qtd").value = "";
}

function comprarPista(quantidade) {
    let qtdPista = parseInt(document.getElementById("qtd-pista").textContent);
    if (quantidade <= qtdPista) {
        qtdPista = qtdPista - quantidade;
        document.getElementById("qtd-pista").textContent = qtdPista;
        alert("Compra realizada com sucesso!");
    } else {
        alert("Essa quantidade de ingressos não está disponível para pista.");

    }
}

function comprarSuperior(quantidade) {
    let qtdSuperior = parseInt(document.getElementById("qtd-superior").textContent);
    if (quantidade <= qtdSuperior) {
        qtdSuperior = qtdSuperior - quantidade;
        document.getElementById("qtd-superior").textContent = qtdSuperior;
        alert("Compra realizada com sucesso!");
    } else {
        alert("Essa quantidade de ingressos não está disponível para cadeiras superiores.");
    }
}

function comprarInferior(quantidade) {
    let qtdInferior = parseInt(document.getElementById("qtd-inferior").textContent);
    if (quantidade <= qtdInferior) {
        qtdInferior = qtdInferior - quantidade;
        document.getElementById("qtd-inferior").textContent = qtdInferior;
        alert("Compra realizada com sucesso!");
    } else {
        alert("Essa quantidade de ingressos não está disponível para cadeiras inferiores.");
    }
}