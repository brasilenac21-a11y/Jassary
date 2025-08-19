// Frases personalizadas
const phrases = [
  "Cachetona Linda",
  "Golda de mi cocoro",
  "Perdoneme seño",
  "Todo troste sin tu perdon"
];

// Imágenes (pon tus fotos en la misma carpeta con estos nombres)
const images = [
  "foto1.jpg",
  "foto2.jpg",
  "foto3.jpg"
];

// Crear frases en posiciones aleatorias (más cantidad)
function createPhrases() {
  const container = document.getElementById("phrases");
  const repeatCount = 3; // Número de veces que se repetirá cada frase

  phrases.forEach(text => {
    for (let i = 0; i < repeatCount; i++) {
      const span = document.createElement("span");
      span.classList.add("phrase");
      span.innerText = text;

      span.style.left = Math.random() * window.innerWidth + "px";
      span.style.top = Math.random() * window.innerHeight + "px";

      container.appendChild(span);

      setInterval(() => {
        span.style.left = Math.random() * window.innerWidth + "px";
        span.style.top = Math.random() * window.innerHeight + "px";
      }, 10000);
    }
  });
}

// Crear imágenes en posiciones aleatorias
function createImages() {
  const container = document.getElementById("phrases");
  images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.classList.add("floating-img");

    img.style.left = Math.random() * window.innerWidth + "px";
    img.style.top = Math.random() * window.innerHeight + "px";

    container.appendChild(img);

    setInterval(() => {
      img.style.left = Math.random() * window.innerWidth + "px";
      img.style.top = Math.random() * window.innerHeight + "px";
    }, 12000);
  });
}

// Fondo de estrellas
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5,
    alpha: Math.random()
  });
}

// Dibujar estrellas normales
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.globalAlpha = star.alpha;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Estrella fugaz
function shootingStar() {
  let x = Math.random() * canvas.width;
  let y = Math.random() * canvas.height / 2;
  let length = Math.random() * 80 + 30;
  let speed = Math.random() * 10 + 6;

  function animate() {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - length, y + length);
    ctx.stroke();

    x += speed;
    y -= speed;

    if (x < canvas.width && y > 0) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

// Animar estrellas y fugaces
function animateStars() {
  drawStars();
  requestAnimationFrame(animateStars);
}

// Llamadas
createPhrases();
createImages();
animateStars();

// Cada 5 segundos, estrella fugaz
setInterval(shootingStar, 5000);
