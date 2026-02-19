console.log("script loaded");

let questions = [
  { q: "What is the capital of Norway?", a: "oslo" },
  { q: "What is the largest ocean on Earth?", a: "pacific" },
  { q: "What continent is Egypt in?", a: "africa" },
  { q: "What ocean is on the east coast of the United States?", a: "atlantic" },
  { q: "What country is Mount Everest in?", a: "nepal" },
  { q: "What country is known for anko (sweet red bean paste)?", a: "japan" },
  { q: "What country is home to the Taj Mahal?", a: "india" },
  { q: "What country is home to Machu Picchu?", a: "peru" },
  { q: "What country is home to the k-pop industry?", a: "south korea" },
  { q: "Where is Kazakhstan?", a: "central asia" },
  { q: "What country has the capital city Nairobi?", a: "kenya" },
  { q: "What country shares food and cultural ties with Thailand?", a: "laos" }
];

let activeQuestions = [];
let current = null;
let input, button, restartButton;

let feedback = "";
let misses = 0;
let maxMisses = 5;
let gameState = "playing";

function setup() {
  let canvas = createCanvas(800, 450);
  canvas.parent("quiz-container");

  textFont("Poppins");
  textAlign(CENTER, TOP);

  activeQuestions = questions.map(q => ({ ...q }));

  buildUI();
  pickNewQuestion();
}

function draw() {
  background(245);
  drawHeader();
  drawBody();
  drawFooter();
  drawFeedbackAccent();
}

function buildUI() {
  input = createInput("");
  input.parent("quiz-container");
  input.size(320, 36);

  button = createButton("Submit");
  button.parent("quiz-container");
  button.size(120, 36);
  button.mousePressed(handleSubmit);

  restartButton = createButton("Restart");
  restartButton.parent("quiz-container");
  restartButton.size(120, 36);
  restartButton.mousePressed(restartGame);
  restartButton.hide();

  input.position(width / 2 - 160, 260);
  button.position(width / 2 - 60, 310);
  restartButton.position(width / 2 - 60, 320);

  input.elt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSubmit();
  });
}

function drawHeader() {
  fill(20);
  textSize(28);
  text("GEOGRAPHY QUIZ", width / 2, 30);
  textStyle(NORMAL);
  

  textSize(16);
  fill(60);
  text("Answer questions correctly to remove them from the quiz.", width / 2, 70);

  fill(30);
  textSize(16);
  text(`Questions left: ${activeQuestions.length}`, width / 2, 110);

  let remaining = maxMisses - misses;
  text(`Misses: ${misses} (You can miss ${remaining} more)`, width / 2, 135);
}

function drawBody() {

rectMode(CENTER);
noFill();
noStroke();
rect(width / 2, 205, 520, 80, 40);
rectMode(CORNER);


  noStroke();
  fill(25);

  if (gameState === "playing") {
    if (current) {
      textSize(22);
      text(current.q, width / 2, 200);
    } else {
      textSize(18);
      text("Loading question...", width / 2, 195);
    }
  } else if (gameState === "won") {
    textSize(26);
    text("🎉 You Win!", width / 2, 195);
  } else if (gameState === "lost") {
    textSize(26);
    text("💀 You Lost! Too many incorrect answers.", width / 2, 195);
  }

  textSize(18);
  fill(gameState === "playing" ? 40 : 60);
  push();
  textAlign(LEFT, TOP);
  text(feedback, 40, 380);
  pop();
}

function drawFooter() {
  fill(120);
  textSize(12);
  text("Tip: answers are not case-sensitive. Try to be exact with spelling.", width / 2, 420);
}

function drawFeedbackAccent() {
  let x = width - 60;
  let y = 70;

  noStroke();

  if (feedback.startsWith("✅")) fill(60, 170, 90);
  else if (feedback.startsWith("❌")) fill(200, 70, 70);
  else fill(180);

  ellipse(x, y, 14, 14);
}

function pickNewQuestion() {
  if (activeQuestions.length === 0) {
    winGame();
    return;
  }

  let idx = floor(random(activeQuestions.length));
  current = activeQuestions[idx];
}

function handleSubmit() {
  if (gameState !== "playing") return;
  if (!current) return;

  let userAnswer = input.value().trim().toLowerCase();
  input.value("");

  if (userAnswer.length === 0) {
    feedback = "⚠️ Type an answer first.";
    return;
  }

  if (isCorrect(userAnswer, current.a)) {
    feedback = "✅ Correct!";
    removeCurrentQuestion();
    pickNewQuestion();
  } else {
    misses++;
    feedback = "❌ Not quite. Try again!";

    if (misses >= maxMisses) {
      loseGame();
    }
  }
}

function isCorrect(user, correct) {
  return user === correct.trim().toLowerCase();
}

function removeCurrentQuestion() {
  for (let i = 0; i < activeQuestions.length; i++) {
    if (activeQuestions[i].q === current.q) {
      activeQuestions.splice(i, 1);
      break;
    }
  }
}

function winGame() {
  gameState = "won";
  feedback = "✨ Hit Restart to play again.";
  endGameUI();
}

function loseGame() {
  gameState = "lost";
  feedback = "✨ Hit Restart to try again.";
  endGameUI();
}

function endGameUI() {
  button.hide();
  input.hide();
  restartButton.show();
}

function restartGame() {
  misses = 0;
  feedback = "";
  gameState = "playing";

  activeQuestions = questions.map(q => ({ ...q }));
  current = null;

  button.show();
  input.show();
  restartButton.hide();

  pickNewQuestion();
}
