// Lógica del juego Lluvia de Letras
// Se generan letras aleatorias que caen desde la parte superior del contenedor.
// El jugador debe presionar la tecla correspondiente antes de que la letra toque el fondo.

document.addEventListener('DOMContentLoaded', () => {
  // Selección de elementos del DOM
  const gameArea = document.getElementById('game-container');
  const scoreEl = document.getElementById('score');
  const livesEl = document.getElementById('lives');
  const messageEl = document.getElementById('message');
  const startButton = document.getElementById('start-button');

  // Variables de estado
  let letters = []; // Array de letras activas en pantalla
  let score = 0;
  let lives = 3;
  let spawnIntervalId = null; // ID del intervalo de aparición de letras
  let animationFrameId = null; // ID de la animación

  /**
   * Función para iniciar o reiniciar el juego.
   */
  function startGame() {
    // Restablecer estado del juego
    score = 0;
    lives = 3;
    updateStats();
    clearLetters();
    messageEl.textContent = '';

    // Iniciar creación de letras cada cierto tiempo (en milisegundos)
    spawnIntervalId = setInterval(spawnLetter, 1500);
    // Iniciar la animación de caída de letras
    animationFrameId = requestAnimationFrame(updateLetters);
  }

  /**
   * Función que genera una nueva letra y la añade al área de juego.
   */
  function spawnLetter() {
    // Generar un carácter aleatorio entre A y Z
    const charCode = 65 + Math.floor(Math.random() * 26);
    const char = String.fromCharCode(charCode);
    // Posición horizontal aleatoria dentro del área de juego
    const maxLeft = gameArea.clientWidth - 30; // Margen aproximado por el ancho de la letra
    const x = Math.random() * maxLeft;
    // Crear elemento span para la letra
    const span = document.createElement('span');
    span.classList.add('letter');
    span.textContent = char;
    span.style.left = `${x}px`;
    span.style.top = '0px';
    // Añadir al DOM
    gameArea.appendChild(span);
    // Añadir al array de letras activas con propiedades adicionales
    letters.push({
      char,
      x,
      y: 0,
      speed: 1 + Math.random() * 1, // Velocidad aleatoria entre 1 y 2 px por frame
      element: span
    });
  }

  /**
   * Función que actualiza la posición de todas las letras existentes.
   */
  function updateLetters() {
    // Recorrer letras y actualizar su posición vertical
    for (let i = letters.length - 1; i >= 0; i--) {
      const letter = letters[i];
      letter.y += letter.speed;
      letter.element.style.top = `${letter.y}px`;
      // Verificar si la letra ha llegado al fondo del área de juego
      if (letter.y >= gameArea.clientHeight - 30) {
        // El jugador falló en interceptar la letra
        removeLetter(i);
        lives--;
        updateStats();
        // Terminar el juego si no hay vidas
        if (lives <= 0) {
          endGame();
          return;
        }
      }
    }
    // Continuar animando mientras el juego siga activo
    animationFrameId = requestAnimationFrame(updateLetters);
  }

  /**
   * Elimina una letra del juego y del DOM.
   * @param {number} index Índice de la letra en el array `letters`.
   */
  function removeLetter(index) {
    const letter = letters[index];
    if (!letter) return;
    // Quitar del DOM
    letter.element.remove();
    // Quitar del array de letras activas
    letters.splice(index, 1);
  }

  /**
   * Actualiza la puntuación y vidas en pantalla.
   */
  function updateStats() {
    scoreEl.textContent = `Puntuación: ${score}`;
    livesEl.textContent = `Vidas: ${lives}`;
  }

  /**
   * Elimina todas las letras en pantalla (por ejemplo, al reiniciar el juego).
   */
  function clearLetters() {
    letters.forEach(l => l.element.remove());
    letters = [];
  }

  /**
   * Termina el juego: detiene la creación y animación de letras y muestra un mensaje.
   */
  function endGame() {
    // Detener intervalos y animación
    clearInterval(spawnIntervalId);
    cancelAnimationFrame(animationFrameId);
    // Limpiar letras restantes
    clearLetters();
    // Mostrar mensaje de fin de juego
    messageEl.textContent = 'Juego terminado. Pulsa "Iniciar" para jugar de nuevo.';
  }

  /**
   * Maneja la pulsación de teclas para interceptar letras.
   * @param {KeyboardEvent} event Evento de teclado
   */
  function handleKeyPress(event) {
    const key = event.key.toUpperCase();
    // Buscar si alguna letra coincide con la tecla pulsada
    for (let i = 0; i < letters.length; i++) {
      if (letters[i].char === key) {
        // Eliminar la letra y aumentar puntuación
        removeLetter(i);
        score++;
        updateStats();
        return; // Interceptar solo una letra por pulsación
      }
    }
  }

  // Listeners
  // Escuchar el clic en el botón de inicio para comenzar o reiniciar el juego
  startButton.addEventListener('click', () => {
    startGame();
  });

  // Escuchar pulsaciones de teclado globalmente durante el juego
  document.addEventListener('keydown', handleKeyPress);
});