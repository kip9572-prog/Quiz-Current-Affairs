const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Who is the CEO of Tesla?",
        options: ["Bill Gates", "Elon Musk", "Jeff Bezos", "Mark Zuckerberg"],
        answer: "Elon Musk"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Jupiter", "Mars", "Saturn"],
        answer: "Jupiter"
    },
    {
        question: "What is the currency of Japan?",
        options: ["Yuan", "Won", "Yen", "Rupee"],
        answer: "Yen"
    },
    {
        question: "Who wrote 'To Kill a Mockingbird'?",
        options: ["Harper Lee", "J.K. Rowling", "Stephen King", "George Orwell"],
        answer: "Harper Lee"
    }
];

const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const scoreScreen = document.getElementById('score-screen');
const startBtn = document.getElementById('start-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');
const correctAnswersEl = document.getElementById('correct-answers');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    startScreen.classList.add('d-none');
    questionScreen.classList.remove('d-none');
    showQuestion();
}

function showQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('btn', 'btn-outline-primary', 'btn-lg', 'btn-option');
        button.addEventListener('click', () => selectAnswer(option));
        optionsEl.appendChild(button);
    });
}

function selectAnswer(selectedOption) {
    const currentQuestion = quizData[currentQuestionIndex];
    if (selectedOption === currentQuestion.answer) {
        score++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    questionScreen.classList.add('d-none');
    scoreScreen.classList.remove('d-none');
    scoreEl.innerText = `${score} / ${quizData.length}`;
    showCorrectAnswers();
}

function showCorrectAnswers() {
    correctAnswersEl.innerHTML = '<h3>Correct Answers:</h3>';
    quizData.forEach((question, index) => {
        correctAnswersEl.innerHTML += `<p>${index + 1}. ${question.question} - <strong>${question.answer}</strong></p>`;
    });
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreScreen.classList.add('d-none');
    startScreen.classList.remove('d-none');
}

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
