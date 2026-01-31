const questions = [
    {
        question: "What does HTML stand for???",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of the Above"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages???",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1
    },
    {
        question: "Which is used to make web pages interactive???",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionE1 = document.getElementById("quetion");
const optionButtons = document.querySelectorAll(".option-btn");
const timerE1 = document.getElementById("timer");
const nextBtn = document.getElementById("next-btn");

loadQuestion();
startTimer();

function loadQuestion() {
    resetTimer();
    const q = questions[currentQuestion];
    questionE1.innerText = q.question;

    optionButtons.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.onclick = () => checkAnswer(index);
    });
}

function checkAnswer(selectdIndex) {
    if (selectedIndex === questions[currentQuestion].answer) {
        score++;
    }
    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
        startTimer();
    } else {
        showResult();
    }
}

function startTimer() {
    timeLeft = 15;
    timerE1.innerText = `Time: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerE1.innerText = `Time: ${timeLeft}s`;

        if (timeLeft === 0) {
            nextQuestion();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
}

function showResult() {
    document.querySelector(".quiz-container").innerHTML = `
    <h2>Quiz Completed !!! </h2>
    <p> Your Score: ${score} / ${questions.length}</p>
    <button onclick="location.reload()">Restart Quiz</button>
    `;
}