const genres = ["Platformer", "Puzzle", "Adventure", "Roguelike", "Rhythm", "Strategy", "Sandbox", "Racing", "Simulation", "Action"];
const mechanics = ["gravity-shifting", "time-rewind", "color-mixing", "orb-bouncing", "ink-drawing", "paper-folding", "light-reflecting", "sound-echo", "shadow-stealth", "growing-plants"];
const twists = ["everything is made of paper", "you control both teams", "the world reacts to music", "collect memories instead of coins", "your character is a bouncing ball", "levels are drawn by players", "night and day change physics", "friends can join as orbs"];

const storyStarts = [
  "In a world where orbs have emotions...",
  "A young inventor discovers a pen that draws living creatures...",
  "Two rival teams of colorful balls must cooperate to save their paper arena...",
  "Every night, the stars fall as glowing orbs that grant wishes...",
  "A library where books can be entered as playable worlds..."
];
const storyMiddles = [
  "but the main character is afraid of heights",
  "and must team up with their former rival",
  "while learning the true meaning of friendship",
  "using only creativity and kindness",
  "before the ink runs out forever"
];

const characterTraits = ["curious", "brave", "kind", "creative", "energetic", "wise", "playful", "determined"];
const characterRoles = ["explorer", "inventor", "guardian", "artist", "scientist", "storyteller", "builder", "healer"];
const characterLooks = ["round like a ball with big eyes", "wearing a paper hat", "with ink-stained hands", "glowing softly", "made of origami", "with colorful trails"];

const challenges = [
  "Design a game where the only control is jumping",
  "Create a level that teaches kindness through gameplay",
  "Invent a new power based on friendship",
  "Make a character that communicates only with colors",
  "Design a puzzle using bouncing physics",
  "Write a short story about an orb that wants to fly",
  "Create a simple game idea in under 5 minutes",
  "Imagine a world where everyone is a different color of ink"
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateGame() {
  const idea = `A ${random(genres)} game with ${random(mechanics)} mechanics, where ${random(twists)}.`;
  document.getElementById('gameIdea').textContent = idea;
}

function generateStory() {
  const story = `${random(storyStarts)} ${random(storyMiddles)}.`;
  document.getElementById('storySeed').textContent = story;
}

function generateCharacter() {
  const char = `A ${random(characterTraits)} ${random(characterRoles)} who is ${random(characterLooks)}.`;
  document.getElementById('character').textContent = char;
}

function generateChallenge() {
  document.getElementById('challenge').textContent = random(challenges);
}

// Initial generation
window.onload = () => {
  generateGame();
  generateStory();
  generateCharacter();
  generateChallenge();
};
