let questions = [
    {
        question: "What is 2 + 2?",
        options: ["2", "3", "4", "5"],
        answer: "4"
    },
    {
        question: "Which language runs in browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: "JavaScript"
    }
];

let currentQuestion = 0;
let selectedAnswer = "";
let score = 0;

function loadQuestion() {

    document.getElementById("question").innerText =
        questions[currentQuestion].question;

    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).innerText =
            questions[currentQuestion].options[i];
    }

    selectedAnswer = "";
}

// Load first question
loadQuestion();

// Option click
for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).onclick = function() {
        selectedAnswer = this.innerText;
    };
}

// Submit click
document.getElementById("submitBtn").onclick = function() {

    if (selectedAnswer === "") {
        alert("Please select an option");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
       score++;
       document.getElementById("scoreText").innerText ="Score: " + score;
    } else {
        alert("Wrong!");
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerText =
    "Quiz Finished! Final Score: " + score;
    }
};
document.getElementById("restartBtn").onclick = function() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("scoreText").innerText = "Score: 0";

    loadQuestion();
};