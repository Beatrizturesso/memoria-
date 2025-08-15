// Nome do usuário
const nomeUsuario = "Seu Nome"; // troque aqui pelo seu nome
document.getElementById("nomeUsuario").textContent = nomeUsuario;

// Lista de emojis de frutas
const frutasEmojis = ["🍎", "🍌", "🍊", "🍇", "🍓", "🍍"];

// Criar as cartas (cada emoji duas vezes)
let cartas = [];
frutasEmojis.forEach(emoji => {
    cartas.push({ valor: emoji, id: emoji + Math.random() });
    cartas.push({ valor: emoji, id: emoji + Math.random() });
});

let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;
let paresEncontrados = 0;

const tabuleiro = document.getElementById("tabuleiro");
const resultado = document.getElementById("resultado");

// Embaralhar as cartas
function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Montar o jogo
function montarJogo() {
    cartas = embaralhar(cartas);
    tabuleiro.innerHTML = "";
    paresEncontrados = 0;
    resultado.textContent = "";
    primeiraCarta = null;
    segundaCarta = null;
    bloqueado = false;

    cartas.forEach((carta, index) => {
        const divCarta = document.createElement("div");
        divCarta.className = "carta";
        divCarta.dataset.valor = carta.valor;
        divCarta.dataset.index = index;
        divCarta.addEventListener("click", clicarCarta);
        tabuleiro.appendChild(divCarta);
    });
}

// Evento ao clicar na carta
function clicarCarta(e) {
    if (bloqueado) return;

    const cartaDiv = e.currentTarget;
    const index = cartaDiv.dataset.index;

    if (cartaDiv.classList.contains("flip") || (primeiraCarta && primeiraCarta.dataset.index === index)) {
        return;
    }

    // Mostrar emoji
    cartaDiv.textContent = cartaDiv.dataset.valor;
    cartaDiv.classList.add("flip");

    if (!primeiraCarta) {
        primeiraCarta = cartaDiv;
    } else {
        segundaCarta = cartaDiv;
        bloqueado = true;

        if (primeiraCarta.dataset.valor === segundaCarta.dataset.valor) {
            paresEncontrados++;
            primeiraCarta = null;
            segundaCarta = null;
            bloqueado = false;

            if (paresEncontrados === frutasEmojis.length) {
                resultado.textContent = "Parabéns! Você encontrou todas as frutas!";
            }
        } else {
            // Ocultar após 1 segundo
            setTimeout(() => {
                primeiraCarta.textContent = "";
                segundaCarta.textContent = "";
                primeiraCarta.classList.remove("flip");
                segundaCarta.classList.remove("flip");
                primeiraCarta = null;
                segundaCarta = null;
                bloqueado = false;
            }, 1000);
        }
    }
}

// Reiniciar o jogo
function reiniciarJogo() {
    montarJogo();
}

// Iniciar ao carregar
montarJogo();
