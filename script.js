const quiz = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: 1
    },
    {
        question: "Which language is used to make web pages interactive?",
        options: ["HTML", "CSS", "JavaScript", "C++"],
        answer: 2
    }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".options button");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const q = quiz[current];
    questionEl.textContent = q.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
    });

    feedback.textContent = "";
    nextBtn.style.display = "none";
}

function checkAnswer(selected) {
    if (selected === quiz[current].answer) {
        feedback.textContent = "✅ Correct!";
        score++;
    } else {
        feedback.textContent = "❌ Wrong!";
    }

    optionBtns.forEach(btn => btn.disabled = true);
    nextBtn.style.display = "block";
}

function nextQuestion() {
    current++;
    if (current < quiz.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Finished 🎉";
        document.querySelector(".options").innerHTML =
            `Your Score: ${score} / ${quiz.length}`;
        nextBtn.style.display = "none";
        feedback.textContent = "";
    }
}

loadQuestion();