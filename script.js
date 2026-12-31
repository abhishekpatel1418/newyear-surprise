// ==================== ELEMENTS SELECTION ====================
const welcomeScreen = document.getElementById("welcome-screen");
const openSurpriseBtn = document.getElementById("open-surprise-btn");
const mainContent = document.getElementById("main-content");

const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicIcon = document.getElementById("music-icon");

const finalSurpriseBtn = document.getElementById("final-surprise-btn");
const finalMessageBox = document.getElementById("final-message-box");

const starsBg = document.getElementById("stars-bg");
const floatingElements = document.getElementById("floating-elements");

// ==================== 1. TWINKLING STARS BACKGROUND ====================
function createStars() {
  const starCount = 90;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    const size = Math.random() * 2.5 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty("--duration", `${Math.random() * 3 + 2}s`);
    starsBg.appendChild(star);
  }
}
createStars();

// ==================== 2. FLOATING HEARTS & SPARKLES ====================
const emojis = ["💖", "✨", "💫", "❤️", "🌟", "🎉"];

function createFloatingItem() {
  const item = document.createElement("span");
  item.classList.add("floating-item");
  item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  item.style.left = `${Math.random() * 100}%`;
  item.style.fontSize = `${Math.random() * 14 + 14}px`;
  item.style.animationDuration = `${Math.random() * 5 + 6}s`;

  floatingElements.appendChild(item);

  // Animation khatam hone ke baad element remove karo (performance ke liye)
  setTimeout(() => {
    item.remove();
  }, 11000);
}

// Har 700ms me ek naya heart/sparkle float hoga
setInterval(createFloatingItem, 700);

// ==================== 3. CONFETTI ENGINE (NO LIBRARY NEEDED) ====================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiPieces = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const confettiColors = ["#ff6ea8", "#ffd166", "#a78bfa", "#ffffff", "#6ee7b7"];

function launchConfetti(count = 140) {
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 4,
      size: Math.random() * 7 + 4,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.25,
      opacity: 1,
    });
  }
  if (!animationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces = confettiPieces.filter((p) => p.opacity > 0.05 && p.y < canvas.height + 30);

  confettiPieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.rotationSpeed;
    p.opacity -= 0.008;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  if (confettiPieces.length > 0) {
    animationId = requestAnimationFrame(animateConfetti);
  } else {
    animationId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// ==================== 4. MUSIC PLAY / PAUSE ====================
let isPlaying = false;

function playMusic() {
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
      musicIcon.textContent = "🎶";
    })
    .catch(() => {
      // Agar assets/music.mp3 abhi nahi daali hai to error ignore karo
      isPlaying = false;
    });
}

function pauseMusic() {
  bgMusic.pause();
  isPlaying = false;
  musicBtn.classList.remove("playing");
  musicIcon.textContent = "🎵";
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

// ==================== 5. OPEN SURPRISE BUTTON ====================
openSurpriseBtn.addEventListener("click", () => {
  // Welcome screen ko smooth fade-out karo
  welcomeScreen.classList.add("fade-out");
  mainContent.classList.remove("hidden");

  // Confetti blast + music start
  launchConfetti(160);
  playMusic();

  // Scroll reveal check karo taaki hero section smoothly dikhe
  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    revealOnScroll();
  }, 750);
});

// ==================== 6. LIVE COUNTDOWN TO 2027 ====================
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const celebrationMsg = document.getElementById("celebration-msg");

// Target date: 1 January 2027, 12:00 AM
const targetDate = new Date("January 1, 2027 00:00:00").getTime();
let newYearCelebrated = false;

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    celebrationMsg.classList.remove("hidden");

    if (!newYearCelebrated && !mainContent.classList.contains("hidden")) {
      newYearCelebrated = true;
      launchConfetti(220);
    }
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==================== 7. SCROLL REVEAL ANIMATION ====================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.88;

  revealElements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// ==================== 8. FINAL SURPRISE BUTTON ====================
finalSurpriseBtn.addEventListener("click", () => {
  finalMessageBox.classList.remove("hidden");
  finalSurpriseBtn.textContent = "Surprise Unlocked! 💖";
  launchConfetti(200);
});