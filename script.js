// Game data and logic
const questions = [
  {
    q: "How can technology help reduce discrimination?",
    A: "Sharing hate messages",
    B: "Reporting discriminatory behavior through an app",
    correct: "B"
  },
  {
    q: "Which democratic action promotes equality?",
    A: "Letting only a few people vote",
    B: "Ensuring everyone has voting rights",
    correct: "B"
  },
  {
    q: "How does technology strengthen democracy?",
    A: "Giving people digital platforms to express their rights",
    B: "Blocking minority voices",
    correct: "A"
  },
  {
    q: "Which action increases discrimination?",
    A: "Access to trustworthy information",
    B: "Spreading fake news online",
    correct: "B"
  },
  {
    q: "How do democracy and technology work together?",
    A: "Helping citizens participate and report unfair situations",
    B: "Hiding discrimination problems",
    correct: "A"
  }
];

let score = 0;
let lives = 3;
let current = 0;

// DOM
const startBtn = document.getElementById('startBtn');
const intro = document.getElementById('intro-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const qNumberEl = document.getElementById('question-number');
const qTextEl = document.getElementById('question-text');
const choices = document.querySelectorAll('.choice');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');
const finalScore = document.getElementById('final-score');
const playAgain = document.getElementById('playAgain');
const qList = document.getElementById('q-list');
const livesIntro = document.getElementById('lives-intro');

// populate question list in the aside
questions.forEach((qq, idx) => {
  const li = document.createElement('li');
  li.textContent = `Q${idx+1}: ${qq.q}`;
  qList.appendChild(li);
});

function startGame(){
  score = 0; lives = 3; current = 0;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  livesIntro.textContent = lives;
  intro.classList.add('hidden');
  endScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  feedback.textContent = '';
  nextBtn.disabled = true;
  showQuestion();
}

function showQuestion(){
  const q = questions[current];
  qNumberEl.textContent = `Question ${current+1}`;
  qTextEl.textContent = q.q;
  choices[0].textContent = `A) ${q.A}`;
  choices[1].textContent = `B) ${q.B}`;
  choices.forEach(b => b.disabled = false);
  nextBtn.disabled = true;
  feedback.textContent = '';
}

choices.forEach(btn => {
  btn.addEventListener('click', () => {
    const choice = btn.getAttribute('data-choice');
    checkAnswer(choice);
  });
});

function checkAnswer(choice){
  const q = questions[current];
  if(choice === q.correct){
    feedback.textContent = 'Correct! +1 score.';
    score += 1;
    scoreEl.textContent = score;
  } else {
    feedback.textContent = 'Incorrect! -1 life.';
    lives -= 1;
    livesEl.textContent = lives;
    if(lives <= 0){
      endGame();
      return;
    }
  }
  // disable choices until next
  choices.forEach(b => b.disabled = true);
  nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
  current += 1;
  if(current >= questions.length){
    endGame(true);
  } else {
    showQuestion();
  }
});

resetBtn.addEventListener('click', () => {
  startGame();
});

startBtn.addEventListener('click', startGame);
playAgain.addEventListener('click', startGame);

function endGame(won){
  gameScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');
  document.getElementById('end-title').textContent = lives <= 0 ? 'Game Over' : 'Finished';
  finalScore.textContent = score;
}