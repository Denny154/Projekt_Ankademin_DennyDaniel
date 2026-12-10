//Hämtar element från Html
const lightColorBtn = document.getElementById("light-color-btn");
const darkColorBtn = document.getElementById("dark-color-btn");
const startBtn = document.getElementById("start-btn");
const quizBox = document.getElementById("quiz-box");


//button
lightColorBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "peachpuff";
    document.body.style.color = "black";
});

darkColorBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "navy";
    document.body.style.color = "white";
});


//Frågorna
const questions = [
    {
        type: "truefalse",
        question: "Att vara ambivalent betyder att man är osäker eller har motstridiga känslor.",
        answers: ["Sant", "Falskt"],
        correctAnswer: "Sant"
    },
    {
        type: "truefalse",
        question: "Ordet optimistisk betyder pessimistisk",
        answers: ["Sant", "Falskt"],
        correctAnswer: "Falskt"
    },
    {

        type: "truefalse",
        question: "En person som är generös är givmild.",
        answers: ["Sant", "Falskt"],
        correctAnswer: "Sant"
    },
    {

        type: "truefalse",
        question: "Ordet avsky betyder uppskattning.",
        answers: ["Sant", "Falskt"],
        correctAnswer: "Falskt"
    },
    {
        type: "truefalse",
        question: "Att ignorera något innebär att man bortser från det.",
        answers: ["Sant", "Falskt"],
        correctAnswer: "Sant"
    },

    {
        type: "multiple",
        question: "Vad betyder ordet frugal?",
        answers: ["Lat", "Sparsam", "Högljudd", "Modig"],
        correctAnswer: "Sparsam"
    },
    {
        type: "multiple",
        question: "Vad betyder ordet koncis?",
        answers: ["Långdragen", "Noggrann", "Kortfattad", "Otydlig"],
        correctAnswer: "Kortfattad"
    },
    {
        type: "multiple",
        question: "Vad betyder ordet obefogad?",
        answers: ["Grundlös", "Farlig", "Oväntad", "Försenad"],
        correctAnswer: "Grundlös"
    },    

    {
        type: "checkbox",
        question: "Vilka ord betyder ungefär samma sak som arg?",
        answers: ["Irriterad", "Förbannad", "Glad", "Upprörd"],
        correctAnswer: ["Irriterad", "Förbannad", "Upprörd"]
    },
    {
        type: "checkbox",
        question: "Vilka ord är synonymer till ordet smart?",
        answers: ["Intelligent", "Klok", "Begåvad", "Trött"],
        correctAnswer: ["Intelligent", "Klok", "Begåvad"]
    }


];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

function showQuestion() {

}

//quizboxen
const questionElement = document.getElementById("nasta-fråga");
const answersElement = document.getElementById("svar-buttons");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nasta-btn");

function showQuestion() {

    nextButton.classList.add("hidden");

    feedbackElement.textContent = "";

    let question = questions[currentQuestion];

    questionElement.textContent = question.question;

    answersElement.innerHTML = "";

    if (question.type === "checkbox") {

        let submitButton = document.createElement("button");
        submitButton.textContent = "Kontrollera svar";
        submitButton.addEventListener("click", function() {
            nextButton.classList.remove("hidden");
        });
        answersElement.appendChild(submitButton);


        question.answers.forEach(function(answer) {

            let checkbox = document.createElement("input");
            
            checkbox.type = "checkbox";

            checkbox.value = answer;

            let label = document.createElement("label");

            label.textContent = answer;

            answersElement.appendChild(checkbox);
            answersElement.appendChild(label);
            answersElement.appendChild(document.createElement("br"));

        });


    }
    else {

        question.answers.forEach(function(answer) {

            let button = document.createElement("button");

            button.textContent = answer;

            button.addEventListener("click", function() {

                if (answer === question.correctAnswer) {
                    score++;
                    feedbackElement.textContent = "Rätt svar!";
                } 
                else {
                    feedbackElement.textContent = "Fel svar!";
                }

                nextButton.classList.remove("hidden");

                const allButtons =
                    answersElement.querySelectorAll("button");

                allButtons.forEach(function(button) {
                    button.disabled = true;
                });

            });

            answersElement.appendChild(button);

        });

    }


}

function showResult() {

    questionElement.textContent = "Quizet är klart!";

    answersElement.innerHTML = "";

    feedbackElement.textContent =
    "Du fick " + score + " av " + questions.length + " rätt.";

    nextButton.classList.add("hidden");

}

nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }
});

//test


startBtn.addEventListener("click", function() {
    quizBox.classList.remove("hidden");
    startBtn.classList.add("hidden");

    showQuestion();
});



