const canvas = document.getElementById("game");

const ctx = canvas.getContext("2d");

const box = 20;

let snake, direction, food, score, game, speed;

let playerName = "";

const tags = ["<div>", "<p>", "<img>", "<a>", "<h1>"];

// INICIAR JOGO

function startGame() {

  playerName = document.getElementById("playerName").value || "Anônimo";

  document.getElementById("menu").style.display = "none";

  document.getElementById("gameContainer").style.display = "block";

  snake = [{ x: 140, y: 140 }];

  direction = "RIGHT";

  score = 0;

  speed = 150;

  food = randomFood();

  document.getElementById("score").innerText = score;

  if (game) clearInterval(game);

  game = setInterval(drawGame, speed);

}

// CONTROLES TECLADO

document.addEventListener("keydown", (e) => {

  setDirectionByKey(e.key);

});

// CONTROLE MOBILE BOTÃO

function setDirection(dir) {

  if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";

  if (dir === "UP" && direction !== "DOWN") direction = "UP";

  if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";

  if (dir === "DOWN" && direction !== "UP") direction = "DOWN";

}

function setDirectionByKey(key) {

  if (key === "ArrowLeft") setDirection("LEFT");

  if (key === "ArrowUp") setDirection("UP");

  if (key === "ArrowRight") setDirection("RIGHT");

  if (key === "ArrowDown") setDirection("DOWN");

}

// 📱 SWIPE (CELULAR)

let touchStartX = 0;

let touchStartY = 0;

canvas.addEventListener("touchstart", function(e) {

  const touch = e.touches[0];

  touchStartX = touch.clientX;

  touchStartY = touch.clientY;

});

canvas.addEventListener("touchend", function(e) {

  const touch = e.changedTouches[0];

  let dx = touch.clientX - touchStartX;

  let dy = touch.clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy)) {

    if (dx > 0) setDirection("RIGHT");

    else setDirection("LEFT");

  } else {

    if (dy > 0) setDirection("DOWN");

    else setDirection("UP");

  }

});

function randomFood() {

  return {

    x: Math.floor(Math.random() * 15) * box,

    y: Math.floor(Math.random() * 15) * box,

    tag: tags[Math.floor(Math.random() * tags.length)]

  };

}

// 🎮 LOOP DO JOGO

function drawGame() {

  ctx.fillStyle = "#161b22";

  ctx.fillRect(0, 0, 300, 300);

  // 🐍 COBRA ARREDONDADA

  snake.forEach((part, index) => {

    ctx.beginPath();

    if (index === 0) {

      ctx.fillStyle = "#00ffcc"; // cabeça

    } else {

      ctx.fillStyle = "#00cc99"; // corpo

    }

    ctx.arc(

      part.x + box / 2,

      part.y + box / 2,

      box / 2,

      0,

      Math.PI * 2

    );

    ctx.fill();

  });

  // 👀 OLHOS NA CABEÇA

  let head = snake[0];

  ctx.fillStyle = "#000";

  ctx.beginPath();

  ctx.arc(head.x + 6, head.y + 6, 2, 0, Math.PI * 2);

  ctx.fill();

  ctx.beginPath();

  ctx.arc(head.x + 14, head.y + 6, 2, 0, Math.PI * 2);

  ctx.fill();

  // 🍴 COMIDA

  ctx.fillStyle = "#ffcc00";

  ctx.fillRect(food.x, food.y, box, box);

  ctx.fillStyle = "#000";

  ctx.font = "10px monospace";

  ctx.fillText(food.tag, food.x + 2, food.y + 12);

  // MOVIMENTO

  let headX = snake[0].x;

  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;

  if (direction === "UP") headY -= box;

  if (direction === "RIGHT") headX += box;

  if (direction === "DOWN") headY += box;

  // COMER

  if (headX === food.x && headY === food.y) {

    score++;

    document.getElementById("score").innerText = score;

    food = randomFood();

    // AUMENTA VELOCIDADE

    if (score % 5 === 0) {

      clearInterval(game);

      speed -= 10;

      game = setInterval(drawGame, speed);

    }

  } else {

    snake.pop();

  }

  const newHead = { x: headX, y: headY };

  // GAME OVER

  if (

    headX < 0 || headY < 0 ||

    headX >= 300 || headY >= 300 ||

    collision(newHead, snake)

  ) {

    clearInterval(game);

    saveScore();

    alert("Game Over 😢");

    location.reload();

  }

  snake.unshift(newHead);

}

function collision(head, array) {

  return array.some(p => p.x === head.x && p.y === head.y);

}

// 🏆 RANKING

function saveScore() {

  let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

  ranking.push({ name: playerName, score: score });

  ranking.sort((a, b) => b.score - a.score);

  ranking = ranking.slice(0, 5);

  localStorage.setItem("ranking", JSON.stringify(ranking));

}

function loadRanking() {

  let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

  const list = document.getElementById("ranking");

  list.innerHTML = ranking

    .map(r => `<li>${r.name} - ${r.score}</li>`)

    .join("");

}

loadRanking();
 