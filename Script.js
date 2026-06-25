const questions = [
    {
        question: "Which language is used for web styling?",
        answers: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Which company developed JavaScript?",
        answers: ["Google", "Netscape", "Microsoft", "Apple"],
        correct: 1
    },
    {
        question: "What does DOM stand for?",
        answers: [
            "Document Object Model",
            "Data Object Management",
            "Digital Ordinance Model",
            "Desktop Object Model"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    answersEl.innerHTML = "";

    let q = questions[currentQuestion];
    questionEl.textContent = q.question;

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.classList.add("answer-btn");

        btn.addEventListener("click", () => selectAnswer(index));

        answersEl.appendChild(btn);
    });
}

function selectAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestion].correct;

    if (selectedIndex === correctIndex) {
        score++;
    }

    Array.from(answersEl.children).forEach(btn => {
        btn.disabled = true;
    });
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("score").textContent =
        `${score} / ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    loadQuestion();
}

loadQuestion();