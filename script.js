const figuras = [
  { nome: "Lua", imagem: "assets/lua.svg" },
  { nome: "Estrela", imagem: "assets/estrela.svg" },
  { nome: "Foguete", imagem: "assets/foguete.svg" },
  { nome: "Planeta", imagem: "assets/planeta.svg" },
  { nome: "Sol", imagem: "assets/sol.svg" },
  { nome: "Terra", imagem: "assets/terra.svg" }
];

const tabuleiro = document.getElementById("tabuleiro");
const contadorJogadas = document.getElementById("jogadas");
const contadorTempo = document.getElementById("tempo");
const mensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");

let primeiraCarta = null;
let bloqueado = false;
let jogadas = 0;
let paresEncontrados = 0;
let segundos = 0;
let relogio = null;
let atraso = null;


function embaralhar(cartas) {
  for (let i = cartas.length - 1; i > 0; i--) {
    const aleatorio = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[aleatorio]] = [cartas[aleatorio], cartas[i]];
  }
  return cartas;
}

function mostrarTempo() {
  const minutos = Math.floor(segundos / 60);
  const restoSegundos = segundos % 60;
  contadorTempo.textContent =
    String(minutos).padStart(2, "0") + ":" + String(restoSegundos).padStart(2, "0");
}

function iniciarRelogio() {
  if (relogio === null) {
    relogio = setInterval(function () {
      segundos++;
      mostrarTempo();
    }, 1000);
  }
}

function virarCarta(evento) {
  const carta = evento.currentTarget;

  if (bloqueado || carta.classList.contains("flip") || carta.classList.contains("acertada")) {
    return;
  }

  iniciarRelogio();
  carta.classList.add("flip");
  carta.setAttribute("aria-label", "Carta " + carta.dataset.figura);

  if (primeiraCarta === null) {
    primeiraCarta = carta;
    return;
  }

  jogadas++;
  contadorJogadas.textContent = jogadas;

  if (primeiraCarta.dataset.figura === carta.dataset.figura) {
    primeiraCarta.classList.add("acertada");
    carta.classList.add("acertada");
    primeiraCarta = null;
    paresEncontrados++;
    mensagem.textContent = "Par encontrado!";

    if (paresEncontrados === figuras.length) {
      clearInterval(relogio);
      mensagem.textContent = "Parabéns! Você encontrou todos os pares.";
    }
  } else {
    bloqueado = true;
    mensagem.textContent = "Tente novamente!";

    atraso = setTimeout(function () {
      primeiraCarta.classList.remove("flip");
      carta.classList.remove("flip");
      primeiraCarta.setAttribute("aria-label", "Carta fechada");
      carta.setAttribute("aria-label", "Carta fechada");
      primeiraCarta = null;
      bloqueado = false;
      atraso = null;
    }, 800);
  }
}

function iniciarJogo() {
  clearInterval(relogio);
  clearTimeout(atraso);
  primeiraCarta = null;
  bloqueado = false;
  jogadas = 0;
  paresEncontrados = 0;
  segundos = 0;
  relogio = null;
  atraso = null;

  contadorJogadas.textContent = "0";
  mostrarTempo();
  mensagem.textContent = "Escolha duas cartas para começar.";
  tabuleiro.innerHTML = "";

  const cartas = embaralhar(figuras.concat(figuras));

  cartas.forEach(function (figura) {
    const carta = document.createElement("button");
    const frente = document.createElement("img");
    const verso = document.createElement("img");

    carta.type = "button";
    carta.className = "memory-card";
    carta.dataset.figura = figura.nome;
    carta.setAttribute("aria-label", "Carta fechada");

    frente.className = "front-face";
    frente.src = figura.imagem;
    frente.alt = figura.nome;

    verso.className = "back-face";
    verso.src = "assets/verso.svg";
    verso.alt = "";

    carta.appendChild(frente);
    carta.appendChild(verso);
    carta.addEventListener("click", virarCarta);
    tabuleiro.appendChild(carta);
  });
}

botaoReiniciar.addEventListener("click", iniciarJogo);
iniciarJogo();
