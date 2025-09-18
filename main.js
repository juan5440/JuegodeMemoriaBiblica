// Personajes bíblicos con emojis y nombres
const BIBLICAL_CHARACTERS = [
  { emoji: '✝️', name: 'Jesús' },
  { emoji: '👑', name: 'David' },
  { emoji: '📜', name: 'Moisés' },
  { emoji: '🕊️', name: 'Noé' },
  { emoji: '⭐', name: 'María' },
  { emoji: '🔨', name: 'José' },
  { emoji: '🐑', name: 'Abel' },
  { emoji: '🌈', name: 'Abraham' },
  { emoji: '🎺', name: 'Josué' },
  { emoji: '💪', name: 'Sansón' },
  { emoji: '👸', name: 'Ester' },
  { emoji: '🙏', name: 'Daniel' },
  { emoji: '🐟', name: 'Jonás' },
  { emoji: '🔔', name: 'Samuel' },
  { emoji: '⚡', name: 'Elías' },
  { emoji: '🎭', name: 'Job' },
  { emoji: '📖', name: 'Juan' },
  { emoji: '⚔️', name: 'Pedro' },
  { emoji: '✍️', name: 'Pablo' },
  { emoji: '👩‍⚕️', name: 'Ruth' }
];

// Configuración de niveles
const LEVEL_CONFIG = {
  1: { pairs: 3, cards: 6 },
  2: { pairs: 4, cards: 8 },
  3: { pairs: 6, cards: 12 },
  4: { pairs: 8, cards: 16 },
  5: { pairs: 10, cards: 20 }
};

class MemoryGame {
  constructor() {
    this.currentLevel = 1;
    this.attempts = 0;
    this.pairsFound = 0;
    this.totalPairs = 0;
    this.flippedCards = [];
    this.gameBoard = [];
    this.isProcessing = false;
    this.startTime = null;
    this.timerInterval = null;
    
    this.initializeElements();
    this.attachEventListeners();
    this.showScreen('start-screen');
  }

  initializeElements() {
    // Pantallas
    this.startScreen = document.getElementById('start-screen');
    this.gameScreen = document.getElementById('game-screen');
    this.victoryScreen = document.getElementById('victory-screen');
    
    // Elementos del juego
    this.gameBoardElement = document.getElementById('game-board');
    this.currentLevelElement = document.getElementById('current-level');
    this.attemptsElement = document.getElementById('attempts');
    this.pairsFoundElement = document.getElementById('pairs-found');
    this.totalPairsElement = document.getElementById('total-pairs');
    this.timerElement = document.getElementById('timer');
    
    // Elementos de victoria
    this.completedLevelElement = document.getElementById('completed-level');
    this.finalTimeElement = document.getElementById('final-time');
    this.finalAttemptsElement = document.getElementById('final-attempts');
    
    // Botones
    this.levelButtons = document.querySelectorAll('.level-btn');
    this.restartBtn = document.getElementById('restart-btn');
    this.backToMenuBtn = document.getElementById('back-to-menu-btn');
    this.nextLevelBtn = document.getElementById('next-level-btn');
    this.replayLevelBtn = document.getElementById('replay-level-btn');
    this.backMenuBtn = document.getElementById('back-menu-btn');
  }

  attachEventListeners() {
    // Botones de nivel
    this.levelButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const level = parseInt(btn.dataset.level);
        this.startLevel(level);
      });
    });

    // Controles del juego
    this.restartBtn.addEventListener('click', () => this.restartGame());
    this.backToMenuBtn.addEventListener('click', () => this.showScreen('start-screen'));
    
    // Pantalla de victoria
    this.nextLevelBtn.addEventListener('click', () => this.nextLevel());
    this.replayLevelBtn.addEventListener('click', () => this.restartGame());
    this.backMenuBtn.addEventListener('click', () => this.showScreen('start-screen'));
  }

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
  }

  startLevel(level) {
    this.currentLevel = level;
    this.attempts = 0;
    this.pairsFound = 0;
    this.totalPairs = LEVEL_CONFIG[level].pairs;
    this.flippedCards = [];
    this.isProcessing = false;
    
    this.updateGameInfo();
    this.createGameBoard();
    this.startTimer();
    this.showScreen('game-screen');
  }

  createGameBoard() {
    const config = LEVEL_CONFIG[this.currentLevel];
    const characters = this.getRandomCharacters(config.pairs);
    
    // Crear pares de cartas
    const cards = [];
    characters.forEach((character, index) => {
      cards.push({ ...character, id: index * 2, pairId: index });
      cards.push({ ...character, id: index * 2 + 1, pairId: index });
    });
    
    // Mezclar cartas
    this.gameBoard = this.shuffleArray(cards);
    
    // Renderizar tablero
    this.renderGameBoard();
  }

  getRandomCharacters(count) {
    const shuffled = this.shuffleArray([...BIBLICAL_CHARACTERS]);
    return shuffled.slice(0, count);
  }

  shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  renderGameBoard() {
    this.gameBoardElement.innerHTML = '';
    this.gameBoardElement.className = `game-board level-${this.currentLevel}`;
    
    this.gameBoard.forEach((character, index) => {
      const card = this.createCardElement(character, index);
      this.gameBoardElement.appendChild(card);
    });
  }

  createCardElement(character, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = index;
    card.dataset.pairId = character.pairId;
    
    card.innerHTML = `
      <div class="card-face card-back">
        <div class="card-back-content">
          <div class="card-number">${index + 1}</div>
          <div class="card-bible-icon">📖</div>
          <div class="card-back-text">Memoria</div>
        </div>
      </div>
      <div class="card-face card-front">
        <div class="character-emoji">${character.emoji}</div>
        <div class="character-name">${character.name}</div>
      </div>
    `;
    
    card.addEventListener('click', () => this.flipCard(card, index));
    
    return card;
  }

  flipCard(cardElement, index) {
    if (this.isProcessing || 
        cardElement.classList.contains('flipped') || 
        cardElement.classList.contains('matched') ||
        this.flippedCards.length >= 2) {
      return;
    }

    cardElement.classList.add('flipped');
    cardElement.classList.add('flipping');
    
    // Remover la clase de animación después de completarse
    setTimeout(() => {
      cardElement.classList.remove('flipping');
    }, 600);

    this.flippedCards.push({ element: cardElement, index, pairId: cardElement.dataset.pairId });

    if (this.flippedCards.length === 2) {
      this.isProcessing = true;
      this.attempts++;
      this.updateGameInfo();
      
      setTimeout(() => {
        this.checkMatch();
      }, 800);
    }
  }

  checkMatch() {
    const [card1, card2] = this.flippedCards;
    
    if (card1.pairId === card2.pairId) {
      // Es una pareja!
      card1.element.classList.add('matched');
      card2.element.classList.add('matched');
      this.pairsFound++;
      this.updateGameInfo();
      
      // Verificar si el juego ha terminado
      if (this.pairsFound === this.totalPairs) {
        setTimeout(() => {
          this.gameCompleted();
        }, 500);
      }
    } else {
      // No es pareja, voltear las cartas de vuelta
      setTimeout(() => {
        card1.element.classList.remove('flipped');
        card2.element.classList.remove('flipped');
      }, 400);
    }
    
    this.flippedCards = [];
    this.isProcessing = false;
  }

  updateGameInfo() {
    this.currentLevelElement.textContent = this.currentLevel;
    this.attemptsElement.textContent = this.attempts;
    this.pairsFoundElement.textContent = this.pairsFound;
    this.totalPairsElement.textContent = this.totalPairs;
  }

  startTimer() {
    this.startTime = Date.now();
    this.timerInterval = setInterval(() => {
      const elapsed = Date.now() - this.startTime;
      const minutes = Math.floor(elapsed / 60000);
      const seconds = Math.floor((elapsed % 60000) / 1000);
      this.timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  gameCompleted() {
    this.stopTimer();
    
    // Actualizar pantalla de victoria
    this.completedLevelElement.textContent = this.currentLevel;
    this.finalTimeElement.textContent = this.timerElement.textContent;
    this.finalAttemptsElement.textContent = this.attempts;
    
    // Mostrar/ocultar botón de siguiente nivel
    if (this.currentLevel < 5) {
      this.nextLevelBtn.style.display = 'block';
    } else {
      this.nextLevelBtn.style.display = 'none';
    }
    
    this.showScreen('victory-screen');
  }

  nextLevel() {
    if (this.currentLevel < 5) {
      this.startLevel(this.currentLevel + 1);
    }
  }

  restartGame() {
    this.stopTimer();
    this.startLevel(this.currentLevel);
  }
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
  new MemoryGame();
});
