const quizData = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Markup",
    ],
    correct: 0,
  },
  {
    question: "Which language is used for styling web pages?",
    answers: ["HTML", "CSS", "Java"],
    correct: 1,
  },
  {
    question: "Which is used for web interactivity?",
    answers: ["Python", "CSS", "JavaScript"],
    correct: 2,
  },
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

loadQuestion();

function loadQuestion() {
  answersEl.innerHTML = "";
  selectedAnswer = null;

  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;

  current.answers.forEach((answer, index) => {
    const li = document.createElement("li");
    li.textContent = answer;

    li.addEventListener("click", () => {
      document
        .querySelectorAll("li")
        .forEach((el) => el.classList.remove("selected"));
      li.classList.add("selected");
      selectedAnswer = index;
    });

    answersEl.appendChild(li);
  });
}

nextBtn.addEventListener("click", () => {
  if (selectedAnswer === null) {
    alert("Please select an answer!");
    return;
  }

  if (selectedAnswer === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizEl.style.display = "none";
  resultEl.style.display = "block";
  scoreText.textContent = `${score} / ${quizData.length}`;
}
