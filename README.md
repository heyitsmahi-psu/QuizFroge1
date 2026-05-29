# 🎯 QuizForge

> **STEM105 — Introduction to Programming | Midterm Project**

A clean, interactive quiz web app built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies, no backend.

---

## 📸 Preview

```
┌──────────────────────────────┐
│   Q  QuizForge               │
│                              │
│  Test your programming       │
│  knowledge. 10 questions.    │
│  Are you ready?              │
│                              │
│  ⏱ 20s   🎯 10Q   🔀 Rand  │
│                              │
│     [ Start Quiz → ]         │
└──────────────────────────────┘
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 📋 **10 Questions** | Randomly selected from a 15-question bank each game |
| ⏱ **Countdown Timer** | 20 seconds per question with animated SVG ring |
| 🔀 **Randomized Questions** | Fisher-Yates shuffle for a fresh quiz every time |
| ✅ **Instant Feedback** | Green / red highlights + message after each answer |
| 📊 **Progress Tracking** | Live score, progress bar, "Question X of 10" |
| 🏆 **Results Screen** | Score, % correct, wrong count, and personalized message |
| 🌙 **Dark Mode** | Toggle with memory (saves to localStorage) |
| 🔊 **Sound Effects** | Generated via Web Audio API — no audio files needed |
| ♿ **Accessible** | Keyboard navigation (Enter/Space to advance) |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |

---

## 🧠 Programming Concepts Used

This project demonstrates all core STEM105 concepts:

```javascript
// ✅ Variables
let score = 0;
const TOTAL_QUESTIONS = 10;

// ✅ Arrays
const questionBank = [ { question: "...", answers: [...], correct: 1 }, ... ];

// ✅ Functions
function startQuiz() { ... }
function handleAnswer(selectedIndex) { ... }

// ✅ Loops
for (let i = 0; i < q.answers.length; i++) {
  const btn = document.createElement('button');
  ...
}

// ✅ if / else
if (selectedIndex === correct) {
  score++;
} else {
  showFeedback(false, "Wrong answer!");
}

// ✅ Event Listeners
startBtn.addEventListener('click', startQuiz);

// ✅ DOM Manipulation
questionText.textContent = q.question;
progressFill.style.width = pct + '%';
```

---

## 🗂 Project Structure

```
quizforge/
│
├── index.html   ← App structure & layout (3 screens)
├── style.css    ← All styling, animations, dark mode, responsive
├── script.js    ← All game logic, timer, questions, sound
└── README.md    ← This file
```

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure, semantic elements |
| **CSS3** | Styling, animations, CSS variables, responsive grid |
| **JavaScript (ES6+)** | Game logic, DOM manipulation, timer, audio |
| **Web Audio API** | Sound effects (no external audio files) |
| **localStorage API** | Remembering dark mode preference |
| **Google Fonts** | Syne (headings) + DM Sans (body text) |

---

## 🚀 How to Run Locally

### Option 1 — Just open the file (simplest)
1. Download or clone this repository
2. Double-click `index.html`
3. It opens in your browser — done!

### Option 2 — Use VS Code Live Server (recommended for development)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. Your browser auto-refreshes on every save

### Option 3 — Python local server (if you have Python)
```bash
# In the project folder:
python -m http.server 8000
# Then open: http://localhost:8000
```

---

## 🌐 Deploy to GitHub Pages

Follow these steps to put your project live on the internet (free!):

**Step 1 — Create a GitHub account**
- Go to [github.com](https://github.com) and sign up (or log in)

**Step 2 — Create a new repository**
- Click the **+** icon → **New repository**
- Name it `quizforge` (or anything you like)
- Set it to **Public**
- Click **Create repository**

**Step 3 — Upload your files**
- On your new repo page, click **uploading an existing file**
- Drag and drop all 4 files: `index.html`, `style.css`, `script.js`, `README.md`
- Click **Commit changes**

**Step 4 — Enable GitHub Pages**
- Go to your repo → **Settings** tab
- Scroll down to the **Pages** section (left sidebar)
- Under **Source**, select `Deploy from a branch`
- Choose branch: `main` | folder: `/ (root)`
- Click **Save**

**Step 5 — Visit your site!**
- After ~1 minute, your site is live at:
  ```
  https://YOUR-USERNAME.github.io/quizforge/
  ```

---

## 📁 File-by-File Summary

### `index.html`
Defines the skeleton of all 3 screens:
- **Start Screen** — logo, tagline, start button
- **Quiz Screen** — progress bar, timer, question card, answer buttons
- **Results Screen** — score, stats, restart button

### `style.css`
All visual design using:
- **CSS custom properties** (variables) for easy theming
- **Flexbox & CSS Grid** for layout
- **@keyframes** for animations (slide-up, bounce, shake, pulse)
- **Media queries** for mobile responsiveness
- **`.dark` class** toggled by JS for dark mode

### `script.js`
All game logic including:
- Question bank (15 questions → 10 randomly selected)
- Timer with SVG animation
- Answer checking with feedback
- Score tracking and results calculation
- Sound generation via Web Audio API
- Dark mode with localStorage persistence

---

## 👤 Author

| Field | Info |
|---|---|
| **Class** | STEM105 — Introduction to Programming |
| **Project** | Midterm Project |
| **Built With** | HTML · CSS · JavaScript |

---

## 📝 License

This project was created for educational purposes as a college midterm assignment.  
Feel free to use it as a learning reference.
