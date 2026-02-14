const startBtn = document.getElementById("startBtn");
const bgMusic = document.getElementById("bgMusic");

// Animated messages
const messages = [
  "You are my favorite person 💖",
  "Every day with you is special 🌸",
  "I love you more than words can say ❤️",
  "You are my forever 🫶"
];
let msgIndex = 0;
const animatedText = document.getElementById("animatedText");

// Slideshow
const images = ["mouse2.jpeg", "mouse2.jpeg", "mouse2.jpeg"];
let imgIndex = 0;
const slideImage = document.getElementById("slideImage");

// Quotes
const quotes = [
  "I saw that you were perfect, and so I loved you.",
  "You are my today and all of my tomorrows.",
  "In you, I found my home.",
  "My heart is and always will be yours."
];
const loveQuote = document.getElementById("loveQuote");

// Countdown with romantic messages
const startDate = new Date("2024-01-01");
const countdownText = document.getElementById("countdownText");

const romanticMessages = [
  "Every moment with you is precious ✨",
  "You make my heart skip a beat 💕",
  "You are my greatest blessing 🙏❤️ · From today, I choose you — always",
  "You are my favorite love story 📖",
  "You are my greatest blessing 🙏❤️ · From today, I choose you — always",
  "With you, forever feels like home 🏠",
  "You are my greatest blessing 🙏❤️ · From today, I choose you — always",
  "My love for you grows every single day 🌹",
  "You are my greatest blessing 🙏❤️ · From today, I choose you — always",
  "Forever starts with you 💫",
  "You are my greatest blessing 🙏❤️ · From today, I choose you — always"
];

function updateCountdown() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const randomMessage = romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
  countdownText.textContent = `${randomMessage} • ${days} beautiful days together`;
}

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤️";
  
  // Random horizontal position
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-30px";
  
  // Random size between 16px and 40px
  const size = Math.random() * 24 + 16;
  heart.style.fontSize = size + "px";
  
  // Random animation duration for variety (8-12 seconds)
  const duration = Math.random() * 4 + 8;
  heart.style.animationDuration = duration + "s";
  
  // Slight horizontal drift
  heart.style.setProperty('--drift', (Math.random() - 0.5) * 100 + "px");
  
  document.body.appendChild(heart);

  // Remove after animation completes
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Sparkling stars around image
function createStar() {
  const star = document.createElement("div");
  star.className = "star";
  star.textContent = "✨";
  
  // Position stars around the image (circular pattern)
  const angle = Math.random() * Math.PI * 2;
  const radius = 150 + Math.random() * 50;
  const x = window.innerWidth / 2 + Math.cos(angle) * radius;
  const y = window.innerHeight / 2.5 + Math.sin(angle) * radius;
  
  star.style.left = x + "px";
  star.style.top = y + "px";
  
  // Random size
  const size = Math.random() * 20 + 10;
  star.style.fontSize = size + "px";
  
  // Random animation duration (2-4 seconds)
  const duration = Math.random() * 2 + 2;
  star.style.animationDuration = duration + "s";
  
  document.body.appendChild(star);

  // Remove after animation completes
  setTimeout(() => {
    star.remove();
  }, duration * 1000);
}

// Start button
startBtn.addEventListener("click", () => {
  // Play music immediately with error handling
  bgMusic.volume = 1;
  bgMusic.currentTime = 0;
  
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      console.log("Music playing!");
    }).catch(error => {
      console.log("Autoplay prevented:", error);
    });
  }
  
  startBtn.style.display = "none";

  setInterval(() => {
    animatedText.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
  }, 3000);

  setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    slideImage.src = images[imgIndex];
  }, 3000);

  setInterval(() => {
    loveQuote.textContent = quotes[Math.floor(Math.random() * quotes.length)];
  }, 4000);

  setInterval(createHeart, 800);
  setInterval(createStar, 600);
  updateCountdown();
  setInterval(updateCountdown, 60000);
});

// 💌 Thought box logic
const thoughtBtn = document.getElementById("thoughtBtn");
const thoughtBox = document.getElementById("thoughtBox");
const closeThought = document.getElementById("closeThought");

thoughtBtn.addEventListener("click", () => {
  thoughtBox.style.display = "flex";
});

closeThought.addEventListener("click", () => {
  thoughtBox.style.display = "none";
});
