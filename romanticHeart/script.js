const heart = document.getElementById("heart");
const phrases = ["i love u", "happy valentine's day"];
let phraseIndex = 0;

// Função para gerar pontos ao longo da curva de um coração
function heartPoints(numPoints) {
  const points = [];
  for (let i = 0; i < numPoints; i++) {
    const t = (Math.PI * 2 * i) / numPoints;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    points.push({ x, y });
  }
  return points;
}

// Renderiza as palavras em formato de coração
function renderHeart() {
  heart.innerHTML = "";
  const points = heartPoints(120);
  const phrase = phrases[phraseIndex];
  phraseIndex = (phraseIndex + 1) % phrases.length;

  points.forEach((p, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = phrase;
    span.style.left = `${p.x * 10}px`;
    span.style.top = `${-p.y * 10}px`;
    span.style.transform = `translate(-50%, -50%)`;
    heart.appendChild(span);
  });
}

// Alterna frases continuamente
renderHeart();
setInterval(renderHeart, 4000);

// Animação suave de flutuação
setInterval(() => {
  document.querySelectorAll(".word").forEach((el, i) => {
    const dx = Math.sin(Date.now() / 2000 + i) * 2;
    const dy = Math.cos(Date.now() / 2000 + i) * 2;
    el.style.transform = `translate(${dx - 50}%, ${dy - 50}%)`;
  });
}, 50);
