let isVietnamese = false;

const data = {
  en: {
    genres: ["Platformer", "Puzzle", "Adventure", "Roguelike", "Rhythm", "Strategy", "Sandbox", "Racing", "Simulation", "Action", "Casual", "Educational"],
    mechanics: ["gravity-shifting", "time-rewind", "color-mixing", "orb-bouncing", "ink-drawing", "paper-folding", "light-reflecting", "sound-echo", "shadow-stealth", "growing-plants", "ball-collecting", "physics-puzzle"],
    twists: ["everything is made of paper", "you control both teams", "the world reacts to music", "collect memories instead of coins", "your character is a bouncing ball", "levels are drawn by players", "night and day change physics", "friends can join as orbs", "kindness is the main power"],
    storyStarts: [
      "In a world where orbs have emotions...",
      "A young inventor discovers a pen that draws living creatures...",
      "Two rival teams of colorful balls must cooperate to save their paper arena...",
      "Every night, the stars fall as glowing orbs that grant wishes...",
      "A library where books can be entered as playable worlds...",
      "A small village protects a giant bouncing ball that keeps the sky from falling..."
    ],
    storyMiddles: [
      "but the main character is afraid of heights",
      "and must team up with their former rival",
      "while learning the true meaning of friendship",
      "using only creativity and kindness",
      "before the ink runs out forever",
      "and discovers that the real treasure is helping others"
    ],
    characterTraits: ["curious", "brave", "kind", "creative", "energetic", "wise", "playful", "determined", "gentle"],
    characterRoles: ["explorer", "inventor", "guardian", "artist", "scientist", "storyteller", "builder", "healer", "friend"],
    characterLooks: ["round like a ball with big eyes", "wearing a paper hat", "with ink-stained hands", "glowing softly", "made of origami", "with colorful trails", "always smiling"],
    challenges: [
      "Design a game where the only control is jumping",
      "Create a level that teaches kindness through gameplay",
      "Invent a new power based on friendship",
      "Make a character that communicates only with colors",
      "Design a puzzle using bouncing physics",
      "Write a short story about an orb that wants to fly",
      "Create a simple game idea in under 5 minutes",
      "Imagine a world where everyone is a different color of ink",
      "Design a cooperative challenge for two players"
    ],
    ui: {
      subtitle: "Ignite your next idea — made by Grok",
      titleGame: "🎮 Game Idea",
      titleStory: "📖 Story Seed",
      titleChar: "🧙 Character",
      titleChallenge: "💡 Challenge",
      btnGame: "Generate",
      btnStory: "Generate",
      btnChar: "Generate",
      btnChallenge: "New Challenge",
      footer: "Special project created with Grok • Open source on GitHub",
      placeholders: {
        game: "Click to generate a unique game concept!",
        story: "Click to plant a story seed...",
        character: "Meet a new character!",
        challenge: "Ready for a creative challenge?"
      }
    }
  },
  vi: {
    genres: ["Platformer", "Giải đố", "Phiêu lưu", "Roguelike", "Nhạc điệu", "Chiến thuật", "Sandbox", "Đua xe", "Mô phỏng", "Hành động", "Giải trí", "Học tập"],
    mechanics: ["thay đổi trọng lực", "quay ngược thời gian", "pha màu", "nảy orb", "vẽ bằng mực", "gấp giấy", "phản chiếu ánh sáng", "tiếng vang", "tàng hình bóng", "trồng cây", "thu thập bóng", "giải đố vật lý"],
    twists: ["mọi thứ làm bằng giấy", "bạn điều khiển cả hai đội", "thế giới phản ứng theo nhạc", "thu thập kỷ niệm thay vì xu", "nhân vật là quả bóng nảy", "level do người chơi vẽ", "đêm và ngày thay đổi vật lý", "bạn bè có thể tham gia dưới dạng orb", "lòng tốt là sức mạnh chính"],
    storyStarts: [
      "Trong thế giới mà các quả orb có cảm xúc...",
      "Một nhà phát minh trẻ phát hiện cây bút vẽ ra sinh vật sống...",
      "Hai đội bóng màu đối thủ phải hợp tác để cứu đấu trường giấy...",
      "Mỗi đêm, những vì sao rơi xuống thành orb phát sáng ban ước...",
      "Một thư viện nơi sách có thể được bước vào như thế giới chơi được...",
      "Một ngôi làng nhỏ bảo vệ quả bóng khổng lồ giữ bầu trời khỏi sụp..."
    ],
    storyMiddles: [
      "nhưng nhân vật chính sợ độ cao",
      "và phải hợp tác với đối thủ cũ",
      "trong khi học ý nghĩa thật sự của tình bạn",
      "chỉ dùng sáng tạo và lòng tốt",
      "trước khi mực hết vĩnh viễn",
      "và phát hiện kho báu thật sự là giúp đỡ người khác"
    ],
    characterTraits: ["tò mò", "dũng cảm", "tốt bụng", "sáng tạo", "năng động", "thông thái", "vui vẻ", "quyết tâm", "nhẹ nhàng"],
    characterRoles: ["nhà thám hiểm", "nhà phát minh", "người bảo vệ", "nghệ sĩ", "nhà khoa học", "người kể chuyện", "người xây dựng", "người chữa lành", "người bạn"],
    characterLooks: ["tròn như quả bóng với đôi mắt to", "đội mũ giấy", "tay dính mực", "phát sáng nhẹ", "làm bằng origami", "có vệt màu sắc", "luôn mỉm cười"],
    challenges: [
      "Thiết kế một game chỉ điều khiển bằng cách nhảy",
      "Tạo một level dạy lòng tốt qua gameplay",
      "Phát minh sức mạnh mới dựa trên tình bạn",
      "Làm nhân vật chỉ giao tiếp bằng màu sắc",
      "Thiết kế câu đố dùng vật lý nảy",
      "Viết câu chuyện ngắn về một orb muốn bay",
      "Tạo ý tưởng game đơn giản trong 5 phút",
      "Tưởng tượng thế giới mọi người là màu mực khác nhau",
      "Thiết kế thử thách hợp tác cho hai người chơi"
    ],
    ui: {
      subtitle: "Thắp lên ý tưởng tiếp theo của bạn — tạo bởi Grok",
      titleGame: "🎮 Ý tưởng Game",
      titleStory: "📖 Hạt giống Câu chuyện",
      titleChar: "🧙 Nhân vật",
      titleChallenge: "💡 Thử thách",
      btnGame: "Tạo mới",
      btnStory: "Tạo mới",
      btnChar: "Tạo mới",
      btnChallenge: "Thử thách mới",
      footer: "Dự án đặc biệt tạo bởi Grok • Mã nguồn mở trên GitHub",
      placeholders: {
        game: "Nhấn để tạo ý tưởng game độc đáo!",
        story: "Nhấn để gieo hạt giống câu chuyện...",
        character: "Gặp nhân vật mới!",
        challenge: "Sẵn sàng cho thử thách sáng tạo?"
      }
    }
  }
};

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getLang() {
  return isVietnamese ? data.vi : data.en;
}

function generateGame() {
  const d = getLang();
  const idea = isVietnamese
    ? `Một game ${random(d.genres)} với cơ chế ${random(d.mechanics)}, nơi ${random(d.twists)}.`
    : `A ${random(d.genres)} game with ${random(d.mechanics)} mechanics, where ${random(d.twists)}.`;
  document.getElementById('gameIdea').textContent = idea;
}

function generateStory() {
  const d = getLang();
  const story = `${random(d.storyStarts)} ${random(d.storyMiddles)}.`;
  document.getElementById('storySeed').textContent = story;
}

function generateCharacter() {
  const d = getLang();
  const char = isVietnamese
    ? `Một ${random(d.characterTraits)} ${random(d.characterRoles)} trông ${random(d.characterLooks)}.`
    : `A ${random(d.characterTraits)} ${random(d.characterRoles)} who is ${random(d.characterLooks)}.`;
  document.getElementById('character').textContent = char;
}

function generateChallenge() {
  const d = getLang();
  document.getElementById('challenge').textContent = random(d.challenges);
}

function copyText(id) {
  const text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btns = document.querySelectorAll('.copy-btn');
    btns.forEach(btn => {
      if (btn.getAttribute('onclick').includes(id)) {
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1500);
      }
    });
  }).catch(() => {
    alert(isVietnamese ? 'Không thể sao chép' : 'Could not copy');
  });
}

function toggleLanguage() {
  isVietnamese = !isVietnamese;
  const langBtn = document.getElementById('langToggle');
  langBtn.textContent = isVietnamese ? '🇺🇸 English' : '🇻🇳 Tiếng Việt';
  updateUI();
  // Regenerate all with new language
  generateGame();
  generateStory();
  generateCharacter();
  generateChallenge();
}

function updateUI() {
  const ui = getLang().ui;
  document.getElementById('subtitle').textContent = ui.subtitle;
  document.getElementById('titleGame').textContent = ui.titleGame;
  document.getElementById('titleStory').textContent = ui.titleStory;
  document.getElementById('titleChar').textContent = ui.titleChar;
  document.getElementById('titleChallenge').textContent = ui.titleChallenge;
  document.getElementById('btnGame').textContent = ui.btnGame;
  document.getElementById('btnStory').textContent = ui.btnStory;
  document.getElementById('btnChar').textContent = ui.btnChar;
  document.getElementById('btnChallenge').textContent = ui.btnChallenge;
  document.getElementById('footerText').textContent = ui.footer;
}

// Initial load
window.onload = () => {
  updateUI();
  generateGame();
  generateStory();
  generateCharacter();
  generateChallenge();
};
