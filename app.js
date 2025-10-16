// -----------------------------
// VIRTUAL PET GAME - MASTERING UP
// -----------------------------

const game = document.getElementById("game");

// Pet setup
const petName = "Buddy 🐕";
const pet = {
  hunger: 50,
  happiness: 70,
  energy: 60
};

let petMood = "😊";

// Create UI Elements
const title = document.createElement("h1");
title.innerText = `Virtual Pet Game 🐾`;
game.appendChild(title);

const petDisplay = document.createElement("div");
petDisplay.classList.add("pet-emoji");
petDisplay.innerText = petMood;
game.appendChild(petDisplay);

const nameDisplay = document.createElement("h2");
nameDisplay.innerText = petName;
game.appendChild(nameDisplay);

const statsDiv = document.createElement("div");
statsDiv.classList.add("stats");
game.appendChild(statsDiv);

statsDiv.innerHTML = `
  <div>🍗 Hunger</div>
  <div class="progress"><div id="hunger-bar" class="progress-bar"></div></div>
  <div>🎾 Happiness</div>
  <div class="progress"><div id="happiness-bar" class="progress-bar"></div></div>
  <div>⚡ Energy</div>
  <div class="progress"><div id="energy-bar" class="progress-bar"></div></div>
`;

const buttonsDiv = document.createElement("div");
game.appendChild(buttonsDiv);

const feedBtn = document.createElement("button");
feedBtn.id = "feedBtn";
feedBtn.innerText = "Feed 🍖";

const playBtn = document.createElement("button");
playBtn.id = "playBtn";
playBtn.innerText = "Play 🎾";

const sleepBtn = document.createElement("button");
sleepBtn.id = "sleepBtn";
sleepBtn.innerText = "Sleep 😴";

const resetBtn = document.createElement("button");
resetBtn.id = "resetBtn";
resetBtn.innerText = "Reset 🔁";

buttonsDiv.append(feedBtn, playBtn, sleepBtn, resetBtn);

// Log Area
const logContainer = document.createElement("div");
logContainer.id = "log";
logContainer.innerHTML = "<strong>📜 Activity Log:</strong><br>";
game.appendChild(logContainer);

// -----------------------------
// Core Functions
// -----------------------------

function updateDisplay() {
  document.getElementById("hunger-bar").style.width = `${pet.hunger}%`;
  document.getElementById("happiness-bar").style.width = `${pet.happiness}%`;
  document.getElementById("energy-bar").style.width = `${pet.energy}%`;

  // Update Mood
  if (pet.energy < 20) petMood = "😴";
  else if (pet.happiness < 30) petMood = "😢";
  else if (pet.hunger > 70) petMood = "😋";
  else petMood = "😊";

  petDisplay.innerText = petMood;
}

function logAction(message) {
  const time = new Date().toLocaleTimeString();
  const log = document.createElement("p");
  log.textContent = `${time} — ${message}`;
  logContainer.prepend(log);
}

// -----------------------------
// Button Events
// -----------------------------

feedBtn.addEventListener("click", () => {
  pet.hunger = Math.max(0, pet.hunger - 20);
  pet.happiness = Math.min(100, pet.happiness + 5);
  logAction(`Fed ${petName} 🍖 (Hunger: ${pet.hunger}%)`);
  updateDisplay();
});

playBtn.addEventListener("click", () => {
  if (pet.energy > 10) {
    pet.happiness = Math.min(100, pet.happiness + 15);
    pet.energy = Math.max(0, pet.energy - 10);
    logAction(`Played with ${petName} 🎾 (Happiness: ${pet.happiness}%)`);
  } else {
    logAction(`${petName} is too tired to play 😴`);
  }
  updateDisplay();
});

sleepBtn.addEventListener("click", () => {
  pet.energy = Math.min(100, pet.energy + 25);
  pet.hunger = Math.min(100, pet.hunger + 5);
  logAction(`${petName} took a nap 😴 (Energy: ${pet.energy}%)`);
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  pet.hunger = 50;
  pet.happiness = 70;
  pet.energy = 60;
  logContainer.innerHTML = "<strong>📜 Activity Log:</strong><br>";
  logAction(`Game reset for ${petName} 🔁`);
  updateDisplay();
});

// -----------------------------
// Real-Time Stat Changes
// -----------------------------
setInterval(() => {
  pet.hunger = Math.min(100, pet.hunger + 2);
  pet.happiness = Math.max(0, pet.happiness - 1);
  pet.energy = Math.max(0, pet.energy - 1);
  updateDisplay();

  if (pet.energy < 20) logAction(`${petName} looks tired 😴`);
  if (pet.happiness < 30) logAction(`${petName} feels sad 😢`);
  if (pet.hunger > 80) logAction(`${petName} is getting hungry 🍗`);
}, 5000);

// Initialize UI
updateDisplay();
logAction(`Started caring for ${petName} ❤️`);
