const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");
const reiniciarBtn = document.getElementById("reiniciar");

const box = 20; // tamaño de cada cuadrado
let snake, direction, food, score, game;

// Inicializar juego
function iniciarJuego() {
  snake = [{ x: 9 * box, y: 10 * box }];
  direction = null;
  food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
  score = 0;
  scoreText.textContent = "Puntaje: " + score;
  reiniciarBtn.classList.add("hidden");

  if (game) clearInterval(game);
  game = setInterval(dibujar, 100);
}

document.addEventListener("keydown", event => {
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function dibujar() {
  ctx.fillStyle = "#073b4c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dibujar snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#ffd166" : "#06d6a0";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);

    ctx.strokeStyle = "#fff";
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  // Dibujar comida
  ctx.fillStyle = "#ef476f";
  ctx.fillRect(food.x, food.y, box, box);

  // Dirección
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  // Comer
  if (snakeX === food.x && snakeY === food.y) {
    score++;
    scoreText.textContent = "Puntaje: " + score;
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    snake.pop();
  }

  const newHead = { x: snakeX, y: snakeY };

  // Colisiones
  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvas.width ||
    snakeY >= canvas.height ||
    colision(newHead, snake)
  ) {
    clearInterval(game);
    scoreText.textContent = "❌ Perdiste. Puntaje: " + score;
    reiniciarBtn.classList.remove("hidden");
    return;
  }

  snake.unshift(newHead);
}

function colision(head, arr) {
  return arr.some(segmento => head.x === segmento.x && head.y === segmento.y);
}

reiniciarBtn.addEventListener("click", iniciarJuego);

iniciarJuego();

