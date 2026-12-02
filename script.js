
// =====================================
// OPERAÇÃO FUTURO - JOGO DA MEMÓRIA
// =====================================

// Os 10 pares do desafio
const pairs = [
    {
        id: 1,
        term: "PYTHON",
        description: "Linguagem usada para criar programas."
    },
    {
        id: 2,
        term: "BANCO DE DADOS",
        description: "Armazena e organiza informações."
    },
    {
        id: 3,
        term: "INTELIGÊNCIA ARTIFICIAL",
        description: "Tecnologia que realiza tarefas inteligentes."
    },
    {
        id: 4,
        term: "HTML",
        description: "Define a estrutura de uma página web."
    },
    {
        id: 5,
        term: "ROBÓTICA",
        description: "Une programação e componentes físicos."
    },
    {
        id: 6,
        term: "SEGURANÇA DIGITAL",
        description: "Protege dados e sistemas."
    },
    {
        id: 7,
        term: "CSS",
        description: "Define a aparência de uma página web."
    },
    {
        id: 8,
        term: "JAVASCRIPT",
        description: "Adiciona interatividade às páginas web."
    },
    {
        id: 9,
        term: "APLICATIVOS",
        description: "Programas criados para realizar tarefas."
    },
    {
        id: 10,
        term: "ALGORITMO",
        description: "Sequência de instruções para resolver um problema."
    }
];

// Elementos da página
const gameBoard = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const attemptsDisplay = document.getElementById("attempts");
const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

const winScreen = document.getElementById("win-screen");
const finalScore = document.getElementById("final-score");
const finalTime = document.getElementById("final-time");

// Variáveis do jogo
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let score = 0;
let attempts = 0;
let matchedPairs = 0;

let seconds = 0;
let timerInterval = null;
let timerStarted = false;


// =====================================
// EMBARALHAR AS CARTAS
// =====================================

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// =====================================
// CRIAR AS CARTAS
// =====================================

function createCards() {
    gameBoard.innerHTML = "";

    const cards = [];

    pairs.forEach(pair => {
        cards.push({
            id: pair.id,
            text: pair.term
        });

        cards.push({
            id: pair.id,
            text: pair.description
        });
    });

    const shuffledCards = shuffle(cards);

    shuffledCards.forEach(cardData => {
        const card = document.createElement("button");

        card.classList.add("card");
        card.type = "button";
        card.setAttribute("aria-label", "Virar carta");

        card.dataset.id = cardData.id;
        card.dataset.text = cardData.text;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">?</div>
                <div class="card-back">
                    ${cardData.text}
                </div>
            </div>
        `;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });
}


// =====================================
// INICIAR CRONÔMETRO
// =====================================

function startTimer() {
    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(remainingSeconds).padStart(2, "0")}`;

    }, 1000);
}


// =====================================
// VIRAR CARTA
// =====================================

function flipCard(card) {
    if (lockBoard) return;

    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    startTimer();

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    attempts++;

    attemptsDisplay.textContent = attempts;

    checkMatch();
}


// =====================================
// VERIFICAR SE AS CARTAS FORMAM UM PAR
// =====================================

function checkMatch() {
    const isMatch =
        firstCard.dataset.id === secondCard.dataset.id;

    if (isMatch) {
        disableMatchedCards();
    } else {
        unflipCards();
    }
}


// =====================================
// QUANDO O PAR ESTÁ CORRETO
// =====================================

function disableMatchedCards() {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    score += 100;
    matchedPairs++;

    scoreDisplay.textContent = score;

    updateProgress();
    resetTurn();

    if (matchedPairs === pairs.length) {
        finishGame();
    }
}


// =====================================
// QUANDO O PAR ESTÁ ERRADO
// =====================================

function unflipCards() {
    lockBoard = true;

    score = Math.max(0, score - 10);
    scoreDisplay.textContent = score;

    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        resetTurn();

    }, 1000);
}


// =====================================
// ATUALIZAR PROGRESSO
// =====================================

function updateProgress() {
    const percentage = (matchedPairs / pairs.length) * 100;

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        `${matchedPairs} de ${pairs.length} pares encontrados`;
}


// =====================================
// LIMPAR A JOGADA ATUAL
// =====================================

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}


// =====================================
// CONCLUIR A MISSÃO
// =====================================

function finishGame() {
    clearInterval(timerInterval);

    // Bônus por número de tentativas
    const bonus = Math.max(0, 300 - attempts * 10);

    const finalPoints = score + bonus;

    finalScore.textContent = finalPoints;

    finalTime.textContent = timerDisplay.textContent;

    winScreen.classList.remove("hidden");
}


// =====================================
// REINICIAR O JOGO
// =====================================

function restartGame() {
    clearInterval(timerInterval);

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    score = 0;
    attempts = 0;
    matchedPairs = 0;

    seconds = 0;
    timerStarted = false;

    scoreDisplay.textContent = "000";
    attemptsDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";

    progressBar.style.width = "0%";
    progressText.textContent = "0 de 10 pares encontrados";

    winScreen.classList.add("hidden");

    createCards();
}


// =====================================
// BOTÕES
// =====================================

document.getElementById("restart-button")
    .addEventListener("click", restartGame);

document.getElementById("play-again")
    .addEventListener("click", restartGame);


// =====================================
// INICIAR O JOGO
// =====================================

createCards();
