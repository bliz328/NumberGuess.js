// Run with: node game.js

const readline = require("readline");
const fs = require("fs");

const FILE = "leaderboard.json";

// Datei laden oder neu erstellen
function loadLeaderboard() {
  if (fs.existsSync(FILE)) {
    return JSON.parse(fs.readFileSync(FILE));
  }
  return {
    Easy: null,
    Normal: null,
    Hard: null,
    Insane: null,
    Custom: null
  };
}

// Speichern
function saveLeaderboard(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

let leaderboard = loadLeaderboard();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let username;

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

// Difficulty
async function chooseDifficulty() {
  const choice = await ask(
    "\nChoose difficulty:\n1. Easy (1-10)\n2. Normal (1-100)\n3. Hard (1-1000)\n4. Insane (1-1000000)\n5. Custom\n> "
  );

  let min, max, label;

  switch (choice) {
    case "1": min = 1; max = 10; label = "Easy"; break;
    case "2": min = 1; max = 100; label = "Normal"; break;
    case "3": min = 1; max = 1000; label = "Hard"; break;
    case "4": min = 1; max = 1000000; label = "Insane"; break;
    case "5":
      min = parseInt(await ask("Enter minimum: "));
      max = parseInt(await ask("Enter maximum: "));
      label = "Custom";
      break;
    default:
      min = 1; max = 10; label = "Easy";
  }

  return { min, max, label };
}

// Attempts
async function getAttempts() {
  const input = await ask("Max tries (Enter = unlimited): ");
  return input ? parseInt(input) : Infinity;
}

// Game loop
async function playGame(secret, min, max, maxTries, label) {
  let attempts = 0;

  while (attempts < maxTries) {
    let remaining = maxTries === Infinity ? "∞" : maxTries - attempts;

    const guess = parseInt(
      await ask(`\nGuess (${min}-${max}) | Left: ${remaining}\n> `)
    );

    attempts++;

    if (guess > secret) {
      console.log("Too high!");
    } else if (guess < secret) {
      console.log("Too low!");
    } else {
      console.log(`🎉 Correct in ${attempts} tries!`);
      updateLeaderboard(label, attempts);
      showLeaderboard();
      return;
    }
  }

  console.log(`❌ Lost! Number was ${secret}`);
}

// Leaderboard update (BEST score only)
function updateLeaderboard(label, attempts) {
  if (!leaderboard[label] || attempts < leaderboard[label].score) {
    leaderboard[label] = {
      name: username,
      score: attempts
    };
    saveLeaderboard(leaderboard); // 🔥 speichern!
  }
}

// Show leaderboard
function showLeaderboard() {
  console.log("\n🏆 Leaderboard:");
  for (let level in leaderboard) {
    if (leaderboard[level]) {
      console.log(`${level}: ${leaderboard[level].name} (${leaderboard[level].score})`);
    } else {
      console.log(`${level}: ---`);
    }
  }
}

// Multiplayer
async function multiplayer() {
  console.log("\nPlayer 1 setup");

  const { min, max, label } = await chooseDifficulty();
  const maxTries = await getAttempts();

  const secret = parseInt(await ask("Secret number: "));
  console.clear();

  console.log("Player 2 guessing...");

  await playGame(secret, min, max, maxTries, label);
}

// Singleplayer
async function singleplayer() {
  const { min, max, label } = await chooseDifficulty();
  const maxTries = await getAttempts();

  const secret = Math.floor(Math.random() * (max - min + 1)) + min;

  await playGame(secret, min, max, maxTries, label);
}

// Start
async function start() {
  username = await ask("Username: ");

  const mode = await ask("\n1 = Singleplayer\n2 = Multiplayer\n> ");

  if (mode === "2") {
    await multiplayer();
  } else {
    await singleplayer();
  }

  rl.close();
}

start();