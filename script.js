const quizData = [
    {
        question: "Which programming language is used for web styling?",
        options: ["HTML", "Python", "CSS", "C++"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Power Unit"],
        answer: 1
    },
    {
        question: "Which of the following is a database?",
        options: ["MongoDB", "Flask", "React", "Node.js"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = opt;

        div.onclick = () => {
            document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
            div.classList.add("selected");
            selectedOption = index;
        };

        optionsEl.appendChild(div);
    });
}

function nextQuestion() {
    if (selectedOption === null) {
        alert("Please select an answer!");
        return;
    }

    if (selectedOption === quizData[currentQuestion].answer) {
        score++;
    }

    selectedOption = null;
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreEl.innerText = `Your Score: ${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuestion();
}

loadQuestion();
