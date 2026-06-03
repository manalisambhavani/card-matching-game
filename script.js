const characters = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', '⭐'];
const winScreen = document.getElementById('winScreen');
const message = document.getElementById('message');
let matchedCount = 0;

characters.sort(() => Math.random() - 0.5);

let seconds = 0;
let timerInterval;
let moves = 0;
let gameStarted = false;

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const timer = document.getElementById('timer');
timer.innerText = '00:00';
const cards = document.querySelectorAll('.card');
const movesText = document.getElementById('moves');
const matchSound = document.getElementById('matchSound');
const wrongSound = document.getElementById('wrongSound');
const restartBtn = document.getElementById('restartBtn');
const playBtn = document.getElementById('playBtn');

playBtn.addEventListener('click', () => {

    gameStarted = true;
    timerInterval = setInterval(() => {

        seconds++;
        const minutes = Math.floor(seconds / 60);

        const remainingSeconds = seconds % 60;

        timer.innerText =
            `${minutes.toString().padStart(2, '0')}:` +
            `${remainingSeconds.toString().padStart(2, '0')}`;

    }, 1000);

    playBtn.disabled = true;

});

cards.forEach((card, index) => {

    card.dataset.char = characters[index];

    card.querySelector('.back').innerText = characters[index];

    card.addEventListener('click', () => {

        if (!gameStarted) return;
        if (lockBoard) return;
        if (card === firstCard) return;
        if (card.classList.contains('matched')) return;

        card.classList.add('flip');

        if (!firstCard) {
            firstCard = card;
            return;
        }

        secondCard = card;
        lockBoard = true;

        moves++;

        movesText.innerText = `Moves: ${moves}`;

        if (firstCard.dataset.char === secondCard.dataset.char) {

            matchedCount += 2;

            message.innerText = "Good Job ✅";
            matchSound.play();

            firstCard.classList.add('matched');
            secondCard.classList.add('matched');

            if (matchedCount === 8) {
                clearInterval(timerInterval);
                setTimeout(() => {

                    winScreen.classList.remove('hidden');
                    winScreen.style.display = 'flex';

                }, 500);

            }
            reset();

        } else {

            message.innerText = "Try Again ❌";
            wrongSound.play();

            setTimeout(() => {

                firstCard.classList.remove('flip');
                secondCard.classList.remove('flip');

                reset();

            }, 1000);

        }

        function reset() {
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }
    });
});

restartBtn.addEventListener('click', () => {

    location.reload();

});
