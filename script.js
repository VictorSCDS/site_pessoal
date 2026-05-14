function exibirDataAtual() {
    const spanData = document.getElementById('data');
    const dataDeHoje = new Date();

    spanData.innerText = dataDeHoje.toLocaleDateString('pt-BR');
}

exibirDataAtual();

function curtir(botaoClicado) {
    if (botaoClicado.innerText === "Curtir") {
        botaoClicado.innerText = "❤️ Curtido";
        botaoClicado.style.backgroundColor = "#f76855";
        botaoClicado.style.color = "#1f1f1f";
    } else {
        botaoClicado.innerText = "Curtir";
        botaoClicado.style.backgroundColor = "#00d26a";
        botaoClicado.style.color = "#1f1f1f";
    }
}