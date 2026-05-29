function createMemoryGame() {
    const cardPairs = ['🚀', '🚀', '💡', '💡', '💻', '💻', '🎨', '🎨', '⚙️', '⚙️'];
    // Adiciona mais um par para o formato 3x3
    cardPairs.push('🌐', '🌐');
    cardPairs.sort(() => Math.random() - 0.5);
    let flippedCards = [];
    let matchedPairs = 0;
    let isReadyToPlay = false;

    const memoryGrid = document.createElement('div');
    memoryGrid.id = 'memory-grid';
    // Estilo para o grid 3x3
    memoryGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    gameContainer.appendChild(memoryGrid);

    cardPairs.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('memory-card', 'flipped'); 
        card.innerHTML = `<div class="face front-face">?</div><div class="face back-face">${emoji}</div>`;
        card.addEventListener('click', () => flipCard(card));
        memoryGrid.appendChild(card);
    });

    setTimeout(() => {
        document.querySelectorAll('.memory-card').forEach(card => card.classList.remove('flipped'));
        isReadyToPlay = true;
    }, 3000); 

    function flipCard(card) {
        if (!isReadyToPlay || flippedCards.length >= 2 || card.classList.contains('flipped')) {
            return;
        }

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            setTimeout(checkMatch, 1000);
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        if (card1.innerHTML === card2.innerHTML) {
            matchedPairs++;
            if (matchedPairs === cardPairs.length / 2) {
                setTimeout(() => {
                    gameTitle.textContent = 'Parabéns!';
                    gameDescription.textContent = 'Você encontrou todos os pares!';
                    nextGameBtn.classList.remove('hidden');
                    skipGameBtn.classList.add('hidden');
                }, 500);
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
        }
        flippedCards = [];
    }
}