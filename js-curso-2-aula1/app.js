let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let NumeroSecreto = gerarNumero();
let tentativa = 1;

function exibirText(tag, texto){
    let referencia = document.querySelector(tag);
    referencia.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female', 
        {rate: 1.2});
}
function exibirMensagemInicial(){
    exibirText('h1','Número Secreto');
    exibirText('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();


function verificarChute(){
    let chute = document.querySelector('input').value;

    if (chute == NumeroSecreto) {
        exibirText('h1', 'Acertou!!!');
        let palavraTentativa = tentativa > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativa} ${palavraTentativa}!!!`;
        exibirText('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if (chute>NumeroSecreto) {
            exibirText('p','O número secreto é menor');
        }else{
            exibirText('p','O número secreto é maior');
        }
        tentativa++;
        Limpar();
    }
}

function gerarNumero(){
    let numeroEscolhido = parseInt(Math.random()*numeroLimite+1);
    let quantidadeDeElemntosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElemntosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumero();
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function Limpar(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    NumeroSecreto = gerarNumero();
    tentativa = 1;
    Limpar();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}
