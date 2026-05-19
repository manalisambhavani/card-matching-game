const characters = ['A', 'A', 'B', 'B', 'C', 'C', 'D', 'D', '⭐'];
const message = document.getElementById('message');
let matchedCount = 0;

characters.sort(() => Math.random() - 0.5);

const boxes = document.querySelectorAll('.box');

let firstCard = null;
let secondCard = null;
let lockBoard = false;

boxes.forEach((box, index) => {

    box.dataset.char = characters[index];

    box.innerText = '?';

    box.addEventListener('click', () => {

        // stop clicking during checking
        if (lockBoard) {
            return;
        }

        // prevent clicking same card
        if (box === firstCard) {
            return;
        }

        // prevent clicking matched cards
        if (box.classList.contains('matched')) {
            return;
        }

        // reveal character
        box.innerText = box.dataset.char;

        // first card selection
        if (firstCard === null) {

            firstCard = box;

        }

        // second card selection
        else {

            secondCard = box;

            lockBoard = true;

            // check match
            if (firstCard.dataset.char === secondCard.dataset.char) {

                matchedCount += 2;
                if (matchedCount === 8) {

                    setTimeout(() => {
                        message.innerText = 'Well Done! 🎉';
                    }, 3000);

                }
                document.getElementById('message').innerText = 'Good Job ✅';
                setTimeout(() => {

                    document.getElementById('message').innerText = '';

                }, 1000);

                firstCard.classList.add('matched');
                secondCard.classList.add('matched');

                firstCard = null;
                secondCard = null;

                lockBoard = false;

            }

            // wrong match
            else {

                document.getElementById('message').innerText = 'Try Again ❌';

                setTimeout(() => {

                    document.getElementById('message').innerText = '';

                }, 1000);
                setTimeout(() => {

                    firstCard.innerText = '?';
                    secondCard.innerText = '?';

                    firstCard = null;
                    secondCard = null;

                    lockBoard = false;

                }, 1000);

            }

        }

    });

});