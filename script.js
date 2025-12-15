const quizData = [
    {
        question: "What is the capital of India?",
        options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
        answer: "New Delhi"
    },
    {
        question: "Which language is used for web apps?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "Who invented JavaScript?",
        options: ["Brendan Eich", "Bill Gates", "Mark Zuckerberg", "Guido van Rossum"],
        answer: "Brendan Eich"
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Trainer Markup Language", "Hyper Text Markup Language", "Hyper Text Making Language", "Hyper Text Machine Language"],
        answer: "Hyper Text Markup Language"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const scoreContainer = document.getElementById('score-container');

function loadQuestion() {
    feedbackEl.textContent = '';
    nextBtn.style.display = 'none';
    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;
    optionsEl.innerHTML = '';
    current.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.addEventListener('click', checkAnswer);
        optionsEl.appendChild(button);
    });
}

function checkAnswer(e) {
    const selected = e.target.textContent;
    const correct = quizData[currentQuestion].answer;
    if (selected === correct) {
        feedbackEl.textContent = 'Correct ✅';
        feedbackEl.style.color = 'green';
        score++;
    } else {
        feedbackEl.textContent = `Wrong ❌. Correct answer: ${correct}`;
        feedbackEl.style.color = 'red';
    }
    Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
    nextBtn.style.display = 'block';
}

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    questionEl.textContent = 'Quiz Completed!';
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.style.display = 'none';
    scoreContainer.textContent = `Your Score: ${score} / ${quizData.length}`;
}

// Initialize first question
loadQuestion();
