const GAME_REF = db.ref("game");

const topicName = {
  fruit: "과일",
  animal: "동물",
  country: "나라",
  flower: "꽃"
};

let playerId = localStorage.getItem("wordFinderPlayerId");
if (!playerId) {
  playerId = "player_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
  localStorage.setItem("wordFinderPlayerId", playerId);
}

let nickname = localStorage.getItem("wordFinderNickname") || "";
let currentGame = null;
let lastFinishedStatus = false;

const joinScreen = document.getElementById("joinScreen");
const gameScreen = document.getElementById("gameScreen");
const nicknameInput = document.getElementById("nicknameInput");
const joinBtn = document.getElementById("joinBtn");
const topicLabel = document.getElementById("topicLabel");
const timeLabel = document.getElementById("timeLabel");
const scoreLabel = document.getElementById("scoreLabel");
const message = document.getElementById("message");
const wordBoard = document.getElementById("wordBoard");
const rankScreen = document.getElementById("rankScreen");

nicknameInput.value = nickname;

function playSound(kind) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  if (kind === "correct") {
    osc.frequency.value = 880;
  } else if (kind === "wrong") {
    osc.frequency.value = 180;
  } else if (kind === "fanfare") {
    osc.frequency.value = 660;
  } else {
    osc.frequency.value = 520;
  }

  gain.gain.value = 0.08;
  osc.start();
  osc.stop(ctx.currentTime + 0.13);
}

joinBtn.addEventListener("click", async () => {
  const name = nicknameInput.value.trim();
  if (!name) {
    alert("이름을 입력하세요.");
    return;
  }

  nickname = name;
  localStorage.setItem("wordFinderNickname", nickname);

  await db.ref("game/players/" + playerId).set({
    name: nickname,
    score: 0,
    joinedAt: Date.now()
  });

  joinScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  playSound("join");
});

GAME_REF.on("value", (snapshot) => {
  const game = snapshot.val();
  if (!game) return;

  currentGame = game;

  const myScore = game.players?.[playerId]?.score ?? 0;

  topicLabel.textContent = topicName[game.topic] || "대기중";
  timeLabel.textContent = game.timeLeft ?? 60;
  scoreLabel.textContent = myScore;

  if (game.status === "playing") {
    message.textContent = `현재 주제는 ${topicName[game.topic]}입니다. 맞는 단어를 클릭하세요!`;
    rankScreen.classList.add("hidden");
    renderWords(game.visibleWords || []);
    lastFinishedStatus = false;
  } else if (game.status === "finished") {
    message.textContent = "🎉 게임 종료!";
    wordBoard.innerHTML = "";
    renderRanking(game.players || {});
    if (!lastFinishedStatus) {
      playFanfare();
      lastFinishedStatus = true;
    }
  } else {
    message.textContent = "강사님이 게임을 시작할 때까지 기다려 주세요.";
    renderWords(game.visibleWords || []);
    rankScreen.classList.add("hidden");
    lastFinishedStatus = false;
  }
});

function renderWords(words) {
  wordBoard.innerHTML = "";

  words.forEach((word) => {
    const button = document.createElement("button");
    button.className = "word";
    button.textContent = word.text;
    button.addEventListener("click", () => handleWordClick(word));
    wordBoard.appendChild(button);
  });
}

async function handleWordClick(word) {
  if (!currentGame || currentGame.status !== "playing") return;

  const isCorrect = word.category === currentGame.topic;
  const change = isCorrect ? 1 : -1;

  document.body.classList.remove("correct-flash", "wrong-flash");
  document.body.classList.add(isCorrect ? "correct-flash" : "wrong-flash");
  playSound(isCorrect ? "correct" : "wrong");

  await db.ref("game/players/" + playerId + "/score").transaction((score) => {
    return (score || 0) + change;
  });
}

function renderRanking(players) {
  const ranking = Object.values(players)
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 3);

  rankScreen.classList.remove("hidden");

  if (ranking.length === 0) {
    rankScreen.innerHTML = "<h2>🏆 결과 없음</h2>";
    return;
  }

  rankScreen.innerHTML = `
    <h2>🎺 TOP 3</h2>
    ${ranking.map((p, index) => `<p>${index + 1}등 ${p.name} - ${p.score || 0}점</p>`).join("")}
  `;
}

function playFanfare() {
  playSound("fanfare");
  setTimeout(() => playSound("correct"), 180);
  setTimeout(() => playSound("correct"), 360);
}
