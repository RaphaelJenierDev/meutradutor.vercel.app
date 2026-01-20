const inputTexto = document.querySelector(".input-texto");
const displayTraducao = document.querySelector(".traducao");
const selectIdioma = document.querySelector(".idioma-selecionado");

// FUNÇÃO: TRADUZIR
async function traduzir() {
    const texto = inputTexto.value;
    const destino = selectIdioma.value;

    if (!texto.trim()) {
        displayTraducao.innerText = "Por favor, digite ou fale algo.";
        return;
    }

    displayTraducao.innerText = "Traduzindo...";

    // API MyMemory: Traduz de Português (pt-BR) para o destino selecionado
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=pt-BR|${destino}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        const resultadoFinal = dados.responseData.translatedText;

        displayTraducao.innerText = resultadoFinal;

        // Toca o áudio da tradução automaticamente
        falarTexto(resultadoFinal, destino);

    } catch (erro) {
        displayTraducao.innerText = "Erro ao buscar tradução.";
        console.error(erro);
    }
}

// FUNÇÃO: MICROFONE
function ouvirMicrofone() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!Recognition) {
        alert("Seu navegador não suporta reconhecimento de voz. Tente usar o Google Chrome.");
        return;
    }

    const recognition = new Recognition();
    recognition.lang = "pt-BR";

    recognition.onstart = () => {
        displayTraducao.innerText = "Pode falar, estou ouvindo...";
    };

    recognition.onresult = (event) => {
        const resultado = event.results[0][0].transcript;
        inputTexto.value = resultado;
        traduzir(); // Traduz logo após terminar de falar
    };

    recognition.onerror = () => {
        displayTraducao.innerText = "Erro ao acessar microfone.";
    };

    recognition.start();
}

// FUNÇÃO: ÁUDIO (VOZ)
function falarTexto(texto, idioma) {
    const sintese = window.speechSynthesis;
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = idioma;
    sintese.speak(fala);
}