const characters = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', '⭐'];
const message = document.getElementById('message');
let matchedCount = 0;

characters.sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const cards = document.querySelectorAll('.card');

cards.forEach((card, index) => {

    card.dataset.char = characters[index];

    card.querySelector('.back').innerText = characters[index];

    card.addEventListener('click', () => {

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

        if (firstCard.dataset.char === secondCard.dataset.char) {

            matchedCount += 2;

            message.innerText = "Good Job ✅";

            firstCard.classList.add('matched');
            secondCard.classList.add('matched');

            if (matchedCount === 8) {

                setTimeout(() => {

                    message.innerText = 'Well Done! 🎉';

                }, 5000);

            }
            reset();

        } else {

            message.innerText = "Try Again ❌";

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
