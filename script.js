/* ============================================================
   QuizForge — script.js
   STEM105 Midterm Project

   PROGRAMMING CONCEPTS USED IN THIS FILE:
   ✅ Variables        — storing data with let / const
   ✅ Arrays           — storing the question bank
   ✅ Functions        — reusable blocks of code
   ✅ Loops            — building the answer buttons
   ✅ if / else        — checking answers, updating score
   ✅ Event Listeners  — responding to button clicks
   ✅ DOM Manipulation — updating what the user sees
   ✅ Timer            — setInterval countdown
   ✅ Randomization    — shuffling questions each game
   ✅ Sound Effects    — AudioContext API
   ============================================================ */


/* ────────────────────────────────────────────────────────────
   SECTION 1: QUESTION BANK (Array of Objects)
   
   Each question is an object with:
     - question  : the question text
     - answers   : array of 4 possible answers
     - correct   : index (0-3) of the right answer
   ──────────────────────────────────────────────────────────── */
const questionBank = [
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: ["#", "//", "/* */", "--"],
    correct: 1
  },
  {
    question: "What keyword in JavaScript declares a variable that cannot be reassigned?",
    answers: ["let", "var", "const", "static"],
    correct: 2
  },
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyperlinks and Text Markup Language",
      "HyperText Markup Language",
      "High-level Text Machine Language",
      "Hyperlink Transfer Meta Language"
    ],
    correct: 1
  },
  {
    question: "Which of these is NOT a primitive data type in JavaScript?",
    answers: ["string", "boolean", "number", "array"],
    correct: 3
  },
  {
    question: "What is the output of: console.log(2 + '3') in JavaScript?",
    answers: ["5", "23", "Error", "undefined"],
    correct: 1   // JavaScript converts 2 to string and concatenates
  },
  {
    question: "Which loop is best when you know exactly how many times to repeat?",
    answers: ["while loop", "do...while loop", "for loop", "foreach loop"],
    correct: 2
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Creative Style Sheets",
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    correct: 2
  },
  {
    question: "In programming, what is a function?",
    answers: [
      "A type of variable",
      "A reusable block of code that performs a task",
      "A loop that runs forever",
      "A way to store multiple values"
    ],
    correct: 1
  },
  {
    question: "Which HTML tag links an external JavaScript file?",
    answers: ["<js>", "<javascript>", "<link>", "<script>"],
    correct: 3
  },
  {
    question: "What does the === operator check in JavaScript?",
    answers: [
      "Assignment",
      "Value equality only",
      "Value AND type equality",
      "Greater-than comparison"
    ],
    correct: 2
  },
  {
    question: "Which method adds an item to the END of an array?",
    answers: ["array.push()", "array.pop()", "array.shift()", "array.unshift()"],
    correct: 0
  },
  {
    question: "What is an if/else statement used for?",
    answers: [
      "Repeating code many times",
      "Storing multiple values",
      "Making decisions based on a condition",
      "Defining a new variable"
    ],
    correct: 2
  },
  {
    question: "What does document.getElementById() do?",
    answers: [
      "Creates a new HTML element",
      "Deletes an HTML element",
      "Selects an HTML element by its id attribute",
      "Changes the page title"
    ],
    correct: 2
  },
  {
    question: "Which value is NOT considered 'falsy' in JavaScript?",
    answers: ["0", "null", "false", "\"hello\""],
    correct: 3   // Non-empty strings are truthy
  },
  {
    question: "What does the 'return' keyword do inside a function?",
    answers: [
      "Stops the entire program",
      "Repeats the function",
      "Sends a value back to where the function was called",
      "Declares a variable"
    ],
    correct: 2
  }
];


/* ────────────────────────────────────────────────────────────
   SECTION 2: GAME STATE VARIABLES
   
   These variables track what's happening during the quiz.
   We use 'let' because they change as the game progresses.
   ──────────────────────────────────────────────────────────── */
let questions       = [];   // shuffled subset of questions for this game
let currentIndex    = 0;    // which question we're on (0 = first)
let score           = 0;    // how many the player got right
let answered        = false; // prevent double-clicking answers
let timerInterval   = null; // holds our setInterval reference
let timeLeft        = 20;   // seconds remaining for current question

const TOTAL_QUESTIONS = 10; // how many questions per game
const TIME_PER_Q      = 20; // seconds per question


/* ────────────────────────────────────────────────────────────
   SECTION 3: DOM ELEMENT REFERENCES
   
   We grab references to HTML elements once, then reuse them.
   This is faster than calling getElementById() every time.
   ──────────────────────────────────────────────────────────── */
const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn      = document.getElementById('start-btn');
const nextBtn       = document.getElementById('next-btn');
const restartBtn    = document.getElementById('restart-btn');
const themeToggle   = document.getElementById('theme-toggle');
const themeIcon     = document.getElementById('theme-icon');

const progressText  = document.getElementById('progress-text');
const progressFill  = document.getElementById('progress-bar-fill');
const liveScore     = document.getElementById('live-score');
const questionText  = document.getElementById('question-text');
const answersGrid   = document.getElementById('answers-grid');
const feedbackEl    = document.getElementById('feedback');
const feedbackIcon  = document.getElementById('feedback-icon');
const feedbackText  = document.getElementById('feedback-text');

const timerCount    = document.getElementById('timer-count');
const timerCircle   = document.getElementById('timer-circle');

const finalScore    = document.getElementById('final-score');
const statCorrect   = document.getElementById('stat-correct');
const statWrong     = document.getElementById('stat-wrong');
const statPct       = document.getElementById('stat-pct');
const resultEmoji   = document.getElementById('result-emoji');
const resultTitle   = document.getElementById('result-title');
const resultMsg     = document.getElementById('result-message');


/* ────────────────────────────────────────────────────────────
   SECTION 4: UTILITY FUNCTIONS (Helper functions)
   ──────────────────────────────────────────────────────────── */

/**
 * showScreen — hides all screens, then shows the requested one.
 * @param {HTMLElement} screen - the section to make visible
 */
function showScreen(screen) {
  // Remove 'active' from all screens (hides them)
  [startScreen, quizScreen, resultsScreen].forEach(s => s.classList.remove('active'));
  // Add 'active' to just the screen we want
  screen.classList.add('active');
}

/**
 * shuffleArray — randomizes the order of an array.
 * Uses the Fisher-Yates algorithm (a classic CS algorithm).
 * @param {Array} arr - the array to shuffle
 * @returns {Array} - a new shuffled array (original is untouched)
 */
function shuffleArray(arr) {
  // Spread operator [...arr] makes a copy so we don't modify the original
  const copy = [...arr];
  // Loop backwards through the array
  for (let i = copy.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    // Swap copy[i] with copy[j] using destructuring
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * playSound — generates a quick sound effect using the Web Audio API.
 * No external audio files needed!
 * @param {string} type - 'correct', 'wrong', or 'click'
 */
function playSound(type) {
  try {
    // AudioContext lets us generate sound with JavaScript
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();   // creates a tone
    const gain = ctx.createGain();         // controls volume

    osc.connect(gain);
    gain.connect(ctx.destination);         // output to speakers

    if (type === 'correct') {
      // Rising two-tone for correct
      osc.frequency.setValueAtTime(440, ctx.currentTime);       // A4
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'wrong') {
      // Low buzz for wrong
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.setValueAtTime(150, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.35);
    } else {
      // Soft click
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.1);
    }
  } catch (e) {
    // If audio fails (e.g. in a restricted browser), silently ignore
    console.warn('Audio not available:', e);
  }
}


/* ────────────────────────────────────────────────────────────
   SECTION 5: TIMER FUNCTIONS
   ──────────────────────────────────────────────────────────── */

/**
 * startTimer — begins the countdown for the current question.
 * Updates the SVG ring and number every second.
 */
function startTimer() {
  timeLeft = TIME_PER_Q;
  updateTimerDisplay(); // show full timer immediately

  // setInterval calls a function repeatedly every 1000ms (1 second)
  timerInterval = setInterval(function() {
    timeLeft--;         // decrease time by 1 each second

    if (timeLeft <= 0) {
      timeLeft = 0;
      clearInterval(timerInterval); // stop the countdown
      handleTimeout();              // time's up!
    }

    updateTimerDisplay();

    // Turn the ring red when 5 seconds or fewer remain
    if (timeLeft <= 5) {
      timerCircle.style.stroke = '#d63031';
      timerCount.style.color   = '#d63031';
    }
  }, 1000);
}

/**
 * stopTimer — stops the countdown (called when user answers).
 */
function stopTimer() {
  clearInterval(timerInterval);
}

/**
 * updateTimerDisplay — syncs the SVG ring and number with timeLeft.
 * The ring shrinks as time runs out.
 */
function updateTimerDisplay() {
  timerCount.textContent = timeLeft;

  // Calculate how much of the ring to show
  // strokeDashoffset 0 = full ring, ringCircumference = empty ring
  const ringC   = 94.25; // circumference from CSS variable
  const fraction = timeLeft / TIME_PER_Q;                  // 0.0 to 1.0
  const offset   = ringC - (fraction * ringC);             // how much to hide
  timerCircle.style.strokeDashoffset = offset;

  // Reset color (could have been turned red)
  if (timeLeft > 5) {
    timerCircle.style.stroke = 'var(--accent)';
    timerCount.style.color   = 'var(--text)';
  }
}

/**
 * handleTimeout — called when timer hits 0.
 * Treats it like a wrong answer with special message.
 */
function handleTimeout() {
  if (answered) return; // already answered somehow
  answered = true;
  
  // Highlight the correct answer so the player can learn
  const buttons = answersGrid.querySelectorAll('.answer-btn');
  buttons.forEach(function(btn, idx) {
    btn.disabled = true;
    if (idx === questions[currentIndex].correct) {
      btn.classList.add('correct');
    }
  });

  // Show feedback
  showFeedback(false, "⏰ Time's up! The correct answer is highlighted.");
  nextBtn.classList.remove('hidden');
}


/* ────────────────────────────────────────────────────────────
   SECTION 6: QUIZ FLOW FUNCTIONS
   ──────────────────────────────────────────────────────────── */

/**
 * startQuiz — resets state and begins a new game.
 * Called when the user clicks "Start Quiz".
 */
function startQuiz() {
  playSound('click');

  // Reset all game state variables
  score        = 0;
  currentIndex = 0;
  answered     = false;

  // Shuffle the question bank and pick the first TOTAL_QUESTIONS
  questions = shuffleArray(questionBank).slice(0, TOTAL_QUESTIONS);

  // Switch to the quiz screen
  showScreen(quizScreen);

  // Display the first question
  loadQuestion();
}

/**
 * loadQuestion — renders the current question and its answer buttons.
 */
function loadQuestion() {
  answered = false;

  // Get the current question object from our array
  const q = questions[currentIndex];

  // ── Update the progress indicator ──
  progressText.textContent = `Question ${currentIndex + 1} of ${TOTAL_QUESTIONS}`;

  // ── Update the progress bar width ──
  const pct = ((currentIndex) / TOTAL_QUESTIONS) * 100;
  progressFill.style.width = pct + '%';

  // ── Update the live score display ──
  liveScore.textContent = score;

  // ── Display the question text ──
  questionText.textContent = q.question;

  // ── Build the answer buttons ──
  answersGrid.innerHTML = ''; // clear old buttons first

  // Loop through the 4 answers and create a button for each
  for (let i = 0; i < q.answers.length; i++) {
    const btn = document.createElement('button');
    btn.className   = 'answer-btn';
    btn.textContent = q.answers[i];

    // Each button knows its own index (i) via a data attribute
    btn.dataset.index = i;

    // Add a click listener to each button
    btn.addEventListener('click', function() {
      handleAnswer(parseInt(this.dataset.index));
    });

    answersGrid.appendChild(btn);
  }

  // ── Hide feedback and Next button ──
  feedbackEl.classList.add('hidden');
  feedbackEl.className = 'feedback hidden';
  nextBtn.classList.add('hidden');

  // ── Start the countdown timer ──
  stopTimer(); // stop any running timer first (safety)
  startTimer();
}

/**
 * handleAnswer — processes the player's answer choice.
 * @param {number} selectedIndex - which button was clicked (0–3)
 */
function handleAnswer(selectedIndex) {
  if (answered) return; // ignore clicks if already answered
  answered = true;
  stopTimer(); // stop the timer

  const q       = questions[currentIndex];
  const correct = q.correct;
  const buttons = answersGrid.querySelectorAll('.answer-btn');

  // Disable all buttons so player can't change their answer
  buttons.forEach(btn => { btn.disabled = true; });

  if (selectedIndex === correct) {
    // ── CORRECT ──
    score++;
    liveScore.textContent = score;

    buttons[selectedIndex].classList.add('correct');
    showFeedback(true, '✅ Correct! Great job!');
    playSound('correct');

  } else {
    // ── WRONG ──
    buttons[selectedIndex].classList.add('wrong');
    buttons[correct].classList.add('correct'); // show the right answer

    showFeedback(false, `❌ Wrong! The answer was: "${q.answers[correct]}"`);
    playSound('wrong');

    // Add a shake animation to the wrong button
    buttons[selectedIndex].classList.add('shake');
  }

  // Show the Next button after answering
  nextBtn.classList.remove('hidden');
}

/**
 * showFeedback — displays the feedback bar inside the card.
 * @param {boolean} isCorrect - true = green feedback, false = red
 * @param {string}  message   - the text to display
 */
function showFeedback(isCorrect, message) {
  feedbackEl.classList.remove('hidden', 'correct-fb', 'wrong-fb');
  feedbackEl.classList.add(isCorrect ? 'correct-fb' : 'wrong-fb');
  feedbackText.textContent = message;
}

/**
 * nextQuestion — advances to the next question or ends the game.
 */
function nextQuestion() {
  playSound('click');
  currentIndex++; // move to the next question

  // if/else: check if the quiz is over
  if (currentIndex >= TOTAL_QUESTIONS) {
    showResults(); // all questions done!
  } else {
    loadQuestion(); // load the next question
  }
}

/**
 * showResults — calculates final stats and displays the results screen.
 */
function showResults() {
  const wrong      = TOTAL_QUESTIONS - score;
  const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);

  // Fill in the stats
  finalScore.textContent  = score;
  statCorrect.textContent = score;
  statWrong.textContent   = wrong;
  statPct.textContent     = percentage + '%';

  // Choose an emoji, title, and message based on score
  // This uses a chain of if / else if / else statements
  if (percentage >= 90) {
    resultEmoji.textContent = '🏆';
    resultTitle.textContent = 'Outstanding!';
    resultMsg.textContent   = 'You\'re a programming prodigy. Perfect score territory!';
  } else if (percentage >= 70) {
    resultEmoji.textContent = '🎉';
    resultTitle.textContent = 'Great Job!';
    resultMsg.textContent   = 'Solid understanding of the fundamentals. Keep it up!';
  } else if (percentage >= 50) {
    resultEmoji.textContent = '📚';
    resultTitle.textContent = 'Good Effort!';
    resultMsg.textContent   = 'You\'re getting there. Review the tricky parts and try again!';
  } else {
    resultEmoji.textContent = '💪';
    resultTitle.textContent = 'Keep Practicing!';
    resultMsg.textContent   = 'Everyone starts somewhere. Review the material and try again!';
  }

  // Fill the progress bar to 100% on results
  progressFill.style.width = '100%';

  showScreen(resultsScreen);
}


/* ────────────────────────────────────────────────────────────
   SECTION 7: DARK MODE TOGGLE
   ──────────────────────────────────────────────────────────── */

/**
 * toggleTheme — switches between light and dark mode.
 * Saves the preference to localStorage so it's remembered.
 */
function toggleTheme() {
  document.body.classList.toggle('dark');

  // Check if dark class is now on/off, update the icon
  if (document.body.classList.contains('dark')) {
    themeIcon.textContent = '☀️';
    localStorage.setItem('quizforge-theme', 'dark');
  } else {
    themeIcon.textContent = '🌙';
    localStorage.setItem('quizforge-theme', 'light');
  }
}

/**
 * loadSavedTheme — restores theme from localStorage on page load.
 */
function loadSavedTheme() {
  const saved = localStorage.getItem('quizforge-theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
    themeIcon.textContent = '☀️';
  }
}


/* ────────────────────────────────────────────────────────────
   SECTION 8: EVENT LISTENERS
   
   Event listeners "listen" for user actions and run a function
   when that action happens (a click, a keypress, etc.)
   ──────────────────────────────────────────────────────────── */

// Start button → begin the quiz
startBtn.addEventListener('click', startQuiz);

// Next button → go to the next question
nextBtn.addEventListener('click', nextQuestion);

// Restart button → go back to start screen
restartBtn.addEventListener('click', function() {
  playSound('click');
  stopTimer();
  showScreen(startScreen);
});

// Theme toggle button → switch dark/light mode
themeToggle.addEventListener('click', toggleTheme);

// Keyboard shortcut: press Enter or Space to advance (accessibility)
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    // Only if Next button is visible
    if (!nextBtn.classList.contains('hidden')) {
      e.preventDefault();
      nextQuestion();
    }
  }
});


/* ────────────────────────────────────────────────────────────
   SECTION 9: INITIALIZATION
   
   This runs when the page first loads.
   ──────────────────────────────────────────────────────────── */

// Restore saved theme preference
loadSavedTheme();

// The start screen is already active via the HTML (.screen.active)
// No other setup needed — the quiz begins when Start is clicked!

console.log('🎯 QuizForge loaded successfully!');
console.log(`📚 ${questionBank.length} questions available in the bank.`);
