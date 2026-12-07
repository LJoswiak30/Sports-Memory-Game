const board = document.getElementById('board');
const message = document.getElementById('message');
const cardValues = ['🏀', '⚽', '🏈', '⚾', '🎾', '🏐', '🏓', '🥊'];
let shuffledCards = [];
let flippedCards = [];
let matchedCards = [];
let gameOver = false;

// Initialize the game
function initializeGame() {
  shuffledCards = [...cardValues, ...cardValues]; // Duplicate cards to make pairs
  shuffledCards.sort(() => Math.random() - 0.5); // Shuffle the cards

  board.innerHTML = ''; // Clear the board
  flippedCards = [];
  matchedCards = [];
  gameOver = false;
  message.textContent = ''; // Clear message

  shuffledCards.forEach((cardValue, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-id', index);
    card.innerHTML = `
      <div class="front"></div>
      <div class="back">${cardValue}</div>
    `;
    card.addEventListener('click', () => flipCard(card, index));
    board.appendChild(card);
  });
}

// Flip a card
function flipCard(card, index) {
  if (gameOver || flippedCards.includes(card) || matchedCards.includes(card)) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

// Check if the flipped cards match
function checkMatch() {
  const [firstCard, secondCard] = flippedCards;
  const firstCardValue = firstCard.querySelector('.back').textContent;
  const secondCardValue = secondCard.querySelector('.back').textContent;

  if (firstCardValue === secondCardValue) {
    matchedCards.push(firstCard, secondCard);
    flippedCards = [];

    // Add celebration animation
    firstCard.classList.add('match');
    secondCard.classList.add('match');

    // Check if all pairs are matched
    if (matchedCards.length === shuffledCards.length) {
      setTimeout(() => {
        message.textContent = '🎉 You Win! All pairs matched! 🎉';
        gameOver = true;
      }, 500);
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      flippedCards = [];
    }, 1000);
  }
}

// Restart the game
function resetGame() {
  initializeGame();
}

// Start the game when the page loads
initializeGame();