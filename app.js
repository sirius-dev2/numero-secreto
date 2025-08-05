exibirMensagemInicial();
let tentativas = 1;
let numeroLimite = 10;
let numerosGerados = [];
let numeroSecreto = gerarNumeroSecreto();

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

function exibirTextoNaTela(tag, texto){
    document.querySelector(tag).innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.0; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

}

function gerarNumeroSecreto(){
    let numeroAleatorio = parseInt(Math.random() * numeroLimite + 1);
    if(numerosGerados.includes(numeroAleatorio)){
        return gerarNumeroSecreto();
    } else {
        numerosGerados.push(numeroAleatorio)
        console.log(numerosGerados)
        return numeroAleatorio;
    }
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemVitoria = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', mensagemVitoria);
        document.getElementById('chutar').setAttribute('disabled', true);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menor!');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior!');
        }
        tentativas++;
        limparCampo();
    }
}

function limparCampo(){
    document.querySelector('input').value = '';
}

function reiniciarJogo(){
    limparCampo()
    exibirMensagemInicial();
    tentativas = 1;
    numeroSecreto = gerarNumeroSecreto();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    document.getElementById('chutar').removeAttribute('disabled');
}