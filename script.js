// --- HEART GAME ---
let score = 0;
const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const secretMessage = document.getElementById("secretMessage");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 90 + "%";
    heart.style.top = "-50px";
    gameArea.appendChild(heart);

    let fall = setInterval(() => {
        heart.style.top = heart.offsetTop + 5 + "px";
        if (heart.offsetTop > 300) {
            heart.remove();
            clearInterval(fall);
        }
    }, 40);

    heart.addEventListener("mousedown", (e) => {
        score++;
        scoreDisplay.textContent = score;
        heart.remove();
        clearInterval(fall);
        if (score === 15) {
            secretMessage.classList.remove("hidden");
        }
    });
}
setInterval(createHeart, 900);

// --- FIREWORKS ---
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color;
        this.velocity = { x: (Math.random() - 0.5) * 10, y: (Math.random() - 0.5) * 10 };
        this.alpha = 1;
    }
    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.015;
    }
}

function launchFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height / 2);
    const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    for (let i = 0; i < 40; i++) particles.push(new Particle(x, y, color));
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        if (p.alpha > 0) { p.update(); p.draw(); }
        else { particles.splice(i, 1); }
    });
    requestAnimationFrame(animate);
}
animate();

// --- PUZZLE ---
const imageSrc = "myphoto.jpg"; 
const puzzleBoard = document.getElementById("puzzleBoard");
const qrReward = document.getElementById("qrReward");

function initPuzzle() {
    const pos = [];
    for(let i=0; i<9; i++) pos.push(`${-(i%3)*100}px ${-Math.floor(i/3)*100}px`);
    const shuffled = [...pos].sort(() => Math.random() - 0.5);

    for(let i=0; i<9; i++) {
        const p = document.createElement("div");
        p.classList.add("piece");
        p.style.backgroundImage = `url(${imageSrc})`;
        p.style.backgroundSize = "300px 300px";
        p.style.backgroundPosition = shuffled[i];
        p.dataset.correct = pos[i];
        p.onclick = (e) => swap(e.target);
        puzzleBoard.appendChild(p);
    }
}

let selected = null;
function swap(piece) {
    if(!selected) {
        selected = piece;
        selected.style.border = "2px solid #d63384";
    } else {
        let temp = selected.style.backgroundPosition;
        selected.style.backgroundPosition = piece.style.backgroundPosition;
        piece.style.backgroundPosition = temp;
        selected.style.border = "1px solid #ffccd5";
        selected = null;
        checkWin();
    }
}

function checkWin() {
    const pieces = document.querySelectorAll(".piece");
    let win = true;
    pieces.forEach(p => {
        if(p.style.backgroundPosition !== p.dataset.correct) win = false;
    });
    if(win) {
        qrReward.classList.remove("hidden");
        setInterval(launchFirework, 500);
    }
}
initPuzzle();