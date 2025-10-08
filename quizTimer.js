let quiz = [
  {
    question: "What is the capital of India?",
    options: ["Hyderabad","Chennai","Delhi","Mumbai"],
    answer: "Delhi",
    explanation: "New Delhi is the capital of India."
  },
  {
    question: "Which of the following is used for web development?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML",
    explanation: "HTML structures web pages. Python, Java, C++ can be used on the server, but HTML is the markup for the web."
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare",
    explanation: "Hamlet is a tragedy written by William Shakespeare around 1600."
  }
];

let currentQuestion = 0;
let sc = 0;
let timeLeft = 30;
let interval = 0;

// Track user answers for analysis
let userAnswers = Array(quiz.length).fill(null);

let timer = document.getElementById("timer");
let questionEl = document.getElementById("question");
let optionsEl = document.getElementById("options");

let timerNum = document.getElementById("timerNum");
let scoreNum = document.getElementById("scoreNum");
let score = document.getElementById("score");

let percentText = document.getElementById("percentText");
let summaryText = document.getElementById("summaryText");

let analysis = document.getElementById("analysis");
let analysisList = document.getElementById("analysisList");

let btn = document.getElementById("btn");

function questionLoad(){
  if(currentQuestion >= quiz.length){
    endQuiz();
    return;
  }
  clearInterval(interval);
  timeLeft = 30;
  timerNum.textContent = timeLeft;
  timeInterval();

  let currentQuiz = quiz[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = "";

  currentQuiz.options.forEach(opt => {
    let b = document.createElement("button");
    b.classList.add("optBtn");
    b.textContent = opt;
    b.onclick = () => checkAns(opt);
    optionsEl.appendChild(b);
  });
}

function checkAns(opt){
  // Store the answer for analysis
  userAnswers[currentQuestion] = opt;

  if(opt === quiz[currentQuestion].answer) sc++;
  currentQuestion++;
  questionLoad();
}

function timeInterval(){
  interval = setInterval(()=>{
    --timeLeft;
    timerNum.textContent = timeLeft;
    if(timeLeft <= 0){
      clearInterval(interval);
      // If time runs out on a question, mark as unanswered, move to next
      currentQuestion++;
      if(currentQuestion >= quiz.length){
        endQuiz();
      } else {
        questionLoad();
      }
    }
  }, 1000);
}

function endQuiz(){
  clearInterval(interval);

  // Hide test UI
  timer.style.display = "none";
  questionEl.style.display = "none";
  optionsEl.style.display = "none";

  // Show score
  score.style.display = "block";
  scoreNum.textContent = `${sc} / ${quiz.length}`;

  const pct = Math.round((sc / quiz.length) * 100);
  percentText.textContent = `Percentage: ${pct}%`;

  // Friendly summary
  let summary = "";
  if (pct === 100) summary = "Excellent! Perfect score.";
  else if (pct >= 80) summary = "Great job! Just a couple of tricky ones.";
  else if (pct >= 50) summary = "Good effort, keep practicing the weak spots.";
  else summary = "No worries, review the explanations and try again.";
  summaryText.textContent = summary;

  // Build analysis list
  analysis.style.display = "block";
  analysisList.innerHTML = ""; 

  quiz.forEach((q, i) => {
    const user = userAnswers[i];
    const isCorrect = user === q.answer;
    const unanswered = user === null;

    const item = document.createElement("div");
    item.className = "analysis-item";

    const qEl = document.createElement("div");
    qEl.className = "analysis-q";
    qEl.textContent = `Q${i+1}: ${q.question}`;

    const yourEl = document.createElement("div");
    yourEl.className = "analysis-your";
    yourEl.innerHTML = `<strong>Your answer:</strong> ${unanswered ? "<em>Not answered</em>" : user}`;

    const corrEl = document.createElement("div");
    corrEl.className = "analysis-corr";
    corrEl.innerHTML = `<strong>Correct answer:</strong> ${q.answer}`;

    const statusEl = document.createElement("div");
    statusEl.className = "analysis-status " + (isCorrect ? "ok" : "no");
    statusEl.textContent = unanswered ? "Time up" : (isCorrect ? "Correct" : "Incorrect");

    const explEl = document.createElement("div");
    explEl.className = "analysis-expl";
    if (q.explanation) explEl.innerHTML = `<em>${q.explanation}</em>`;

    item.appendChild(qEl);
    item.appendChild(yourEl);
    item.appendChild(corrEl);
    item.appendChild(statusEl);
    item.appendChild(explEl);

    analysisList.appendChild(item);
  });

  btn.style.display = "block";
}

function reStart(){
  currentQuestion = 0;
  sc = 0;
  timeLeft = 30;
  userAnswers = Array(quiz.length).fill(null);

  timer.style.display = "block";
  questionEl.style.display = "block";
  optionsEl.style.display = "block";

  score.style.display = "none";
  analysis.style.display = "none";
  btn.style.display = "none";

  questionLoad();
}

questionLoad();

