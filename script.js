// Personalize these two values before sharing the page.
const SETTINGS = {
  allowedName: "ZEMIN",       // Change this to the name accepted on the welcome screen.
  displayName: " AKIB ZEMINNNNNNN"         // Name shown on the final celebration screen.
};

const welcomeScreen = document.getElementById("welcomeScreen");
const proposalScreen = document.getElementById("proposalScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const nameError = document.getElementById("nameError");
const choiceMessage = document.getElementById("choiceMessage");
const signatureName = document.getElementById("signatureName");
const sparkleLayer = document.getElementById("sparkleLayer");

function showScreen(screenToShow) {
  [welcomeScreen, proposalScreen, celebrationScreen].forEach(screen => {
    screen.classList.add("is-hidden");
  });
  screenToShow.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = ["♡", "♥", "✧"][Math.floor(Math.random() * 3)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty("--duration", `${5 + Math.random() * 5}s`);
  heart.style.fontSize = `${14 + Math.random() * 22}px`;
  sparkleLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

let heartTimer;
function startHearts() {
  clearInterval(heartTimer);
  heartTimer = setInterval(makeHeart, 650);
}
startHearts();

nameForm.addEventListener("submit", event => {
  event.preventDefault();
  const entered = nameInput.value.trim();
  if (!entered) {
    nameError.textContent = "Please enter a name first.";
    return;
  }
  // Set allowedName to "*" if you want to accept any name.
  if (SETTINGS.allowedName !== "*" &&
      entered.toLocaleLowerCase() !== SETTINGS.allowedName.trim().toLocaleLowerCase()) {
    nameError.textContent = "That name doesn't match. Please try again.";
    nameInput.focus();
    return;
  }
  nameError.textContent = "";
  signatureName.textContent = SETTINGS.displayName;
  showScreen(proposalScreen);
});

document.getElementById("yesButton").addEventListener("click", () => {
  showScreen(celebrationScreen);
  launchConfetti();
  for (let i = 0; i < 16; i++) setTimeout(makeHeart, i * 100);
});

document.getElementById("noButton").addEventListener("click", () => {
  choiceMessage.textContent = "That's okay. Take all the time you need. 💗";
});

document.getElementById("replayButton").addEventListener("click", () => {
  nameInput.value = "";
  nameError.textContent = "";
  choiceMessage.textContent = "";
  showScreen(welcomeScreen);
});

function launchConfetti() {
  const symbols = ["✦", "♥", "●", "◆"];
  for (let i = 0; i < 85; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.color = ["#ffd5e3", "#f5a9c4", "#d7c5ff", "#fff0b8"][i % 4];
    piece.style.setProperty("--fall", `${2.5 + Math.random() * 2.5}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.fontSize = `${10 + Math.random() * 12}px`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
