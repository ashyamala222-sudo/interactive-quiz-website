const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Hyderabad"],
    answer: "New Delhi"
  },
  {
    question: "Which language is used to structure a web page?",
    options: ["CSS", "JavaScript", "HTML", "Python"],
    answer: "HTML"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: "Central Processing Unit"
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  }
];

let currentQuestion = 0;
let score = 0;
let userName = "";

const welcomeSection = document.getElementById("welcome");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const nameInput = document.getElementById("username");
const optionsContainer = document.getElementById("options");
const nextButton = document.getElementById("nextBtn");

document.getElementById("startBtn").addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", restartQuiz);
nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") startQuiz();
});

function startQuiz() {
  userName = nameInput.value.trim();
  if (!userName) {
    nameInput.focus();
    nameInput.setCustomValidity("Please enter your name.");
    nameInput.reportValidity();
    nameInput.setCustomValidity("");
    return;
  }

  currentQuestion = 0;
  score = 0;
  welcomeSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const current = questions[currentQuestion];
  document.getElementById("question").textContent = current.question;
  document.getElementById("counter").textContent =
    `${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  document.getElementById("progressText").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("progressFill").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  optionsContainer.replaceChildren();
  current.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = option;
    radio.id = `answer-${index}`;

    const text = document.createElement("span");
    text.textContent = option;

    label.append(radio, text);
    optionsContainer.appendChild(label);
  });

  document.getElementById("error").textContent = "";
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? "Finish Quiz ✓"
    : 'Next Question <span aria-hidden="true">→</span>';
}

function nextQuestion() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) {
    document.getElementById("error").textContent =
      "Please choose an answer before continuing.";
    return;
  }

  if (selected.value === questions[currentQuestion].answer) score += 1;
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  document.getElementById("resultName").textContent = userName;
  document.getElementById("score").textContent = score;

  let message;
  if (score === 5) message = "Perfect score! You got every question right.";
  else if (score >= 3) message = "Well done! You have a good understanding.";
  else message = "Good try! Keep learning and give it another go.";

  document.getElementById("message").textContent = message;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userName = "";
  nameInput.value = "";
  resultSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  welcomeSection.classList.remove("hidden");
  nameInput.focus();
}
