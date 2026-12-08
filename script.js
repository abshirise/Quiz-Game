// ========================================
// 1. QUESTIONS ARRAY OF OBJECTS
// ========================================

const questions = [
    {
        question: "What does HTML stand for?",
        choices: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used to style web pages?",
        choices: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        choices: ["var", "let", "const", "define"],
        answer: "const"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        choices: ["<!-- -->", "//", "**", "##"],
        answer: "//"
    },
    {
        question: "Which method adds an element to an array?",
        choices: ["pop()", "push()", "shift()", "join()"],
        answer: "push()"
    },
    {
        question: "What does DOM stand for?",
        choices: [
            "Document Object Model",
            "Data Object Management",
            "Digital Ordinance Model",
            "Document Order Method"
        ],
        answer: "Document Object Model"
    },
    {
        question: "Which method selects an element by its ID?",
        choices: [
            "queryClass()",
            "getElementById()",
            "getElement()",
            "selectId()"
        ],
        answer: "getElementById()"
    },
    {
        question: "Which operator checks strict equality?",
        choices: ["=", "==", "===", "!="],
        answer: "==="
    },
    {
        question: "Which loop runs while a condition is true?",
        choices: ["for", "while", "if", "switch"],
        answer: "while"
    },
    {
        question: "Which function converts JSON into a JavaScript object?",
        choices: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: "JSON.parse()"
    }
];


// ========================================
// 2. SCORE OBJECT
// ========================================

const score = {
    player: 0,
    computer: 0
};


// ========================================
// 3. GAME VARIABLES
// ========================================

let currentQuestion = 0;
let selectedAnswer = false;


// ========================================
// 4. DOM ELEMENTS
// ========================================

const startSection = document.getElementById("start-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const questionNumber = document.getElementById("question-number");
const turn = document.getElementById("turn");

const playerScore = document.getElementById("player-score");
const computerScore = document.getElementById("computer-score");

const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");

const finalScore = document.getElementById("final-score");
const finalPlayerScore = document.getElementById("final-player-score");
const finalComputerScore = document.getElementById("final-computer-score");

const resultMessage = document.getElementById("result-message");
const resultTitle = document.getElementById("result-title");
const resultIcon = document.getElementById("result-icon");


// ========================================
// 5. START GAME
// ========================================

function startGame() {

    currentQuestion = 0;

    score.player = 0;
    score.computer = 0;

    selectedAnswer = false;

    updateScore();

    startSection.classList.add("hidden");
    resultSection.classList.add("hidden");

    quizSection.classList.remove("hidden");

    showQuestion();

}

startBtn.addEventListener("click", startGame);


// ========================================
// 6. DISPLAY QUESTION
// ========================================

function showQuestion() {

    selectedAnswer = false;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    turn.textContent = "Your Turn";

    feedback.textContent = "";
    feedback.style.color = "";

    nextBtn.disabled = true;
    nextBtn.textContent = "Next Question →";

    // Update progress bar

    const progressPercentage =
        (currentQuestion / questions.length) * 100;

    progress.style.width = `${progressPercentage}%`;

    progressContainer.setAttribute(
        "aria-valuenow",
        currentQuestion
    );

    // Clear previous options

    optionsElement.innerHTML = "";

    // Display answer choices using forEach()

    current.choices.forEach((choice, index) => {

        const button = document.createElement("button");

        button.classList.add("option-btn");

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${choice}`;

        button.dataset.answer = choice;

        button.addEventListener("click", function () {

            checkAnswer(choice, button);

        });

        optionsElement.appendChild(button);

    });

}


// ========================================
// 7. CHECK ANSWER USING IF / ELSE
// ========================================

function checkAnswer(choice, selectedButton) {

    // Prevent multiple answers

    if (selectedAnswer) {
        return;
    }

    selectedAnswer = true;

    const correctAnswer = questions[currentQuestion].answer;

    const allButtons =
        document.querySelectorAll(".option-btn");

    // Disable all answer buttons

    allButtons.forEach(button => {

        button.disabled = true;

        // Highlight correct answer

        if (button.dataset.answer === correctAnswer) {

            button.classList.add("correct");

        }

    });


    // Check the selected answer

    if (choice === correctAnswer) {

        score.player++;

        feedback.textContent =
            "🎉 Correct! Great job!";

        feedback.style.color = "#28a745";

    } else {

        score.computer++;

        selectedButton.classList.add("wrong");

        feedback.textContent =
            `❌ Incorrect! Correct answer: ${correctAnswer}`;

        feedback.style.color = "#e74c3c";

    }


    // Update scores

    updateScore();

    turn.textContent = "Round Completed";

    // Enable next question button

    nextBtn.disabled = false;

    // Change button text on final question

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = "See Final Results 🏆";

    }

}


// ========================================
// 8. UPDATE SCORE
// ========================================

function updateScore() {

    playerScore.textContent = score.player;

    computerScore.textContent = score.computer;

}


// ========================================
// 9. NEXT QUESTION
// ========================================

nextBtn.addEventListener("click", function () {

    if (!selectedAnswer) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

});


// ========================================
// 10. SHOW FINAL RESULTS
// ========================================

function showResults() {

    quizSection.classList.add("hidden");

    resultSection.classList.remove("hidden");

    // Complete progress bar

    progress.style.width = "100%";

    progressContainer.setAttribute(
        "aria-valuenow",
        questions.length
    );

    // Display final scores

    finalScore.textContent =
        `${score.player} / ${questions.length}`;

    finalPlayerScore.textContent = score.player;

    finalComputerScore.textContent = score.computer;


    // Determine the winner

    if (score.player > score.computer) {

        resultIcon.textContent = "🏆";

        resultTitle.textContent = "Congratulations! You Won!";

        resultMessage.textContent =
            "Amazing work! You scored more points than the computer.";

    } else if (score.player < score.computer) {

        resultIcon.textContent = "😔";

        resultTitle.textContent = "You Lost!";

        resultMessage.textContent =
            "The computer won this round. Keep practicing and try again!";

    } else {

        resultIcon.textContent = "🤝";

        resultTitle.textContent = "It's a Tie!";

        resultMessage.textContent =
            "Both players scored equally. Great competition!";

    }

}


// ========================================
// 11. RESTART GAME
// ========================================

restartBtn.addEventListener("click", function () {

    startGame();

});
