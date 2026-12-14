//Hämtar element från Html
const lightColorBtn = document.getElementById("light-color-btn");
const darkColorBtn = document.getElementById("dark-color-btn");
const startBtn = document.getElementById("start-btn");
const quizBox = document.getElementById("quiz-box");
const quizContainer = document.querySelector(".quiz-container");

//tema-button
lightColorBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "peachpuff";
    document.body.style.color = "black";
    quizContainer.style.backgroundColor = "white";
});

darkColorBtn.addEventListener("click", function() {
    document.body.style.backgroundColor = "navy";
    document.body.style.color = "white";
    quizContainer.style.backgroundColor = "#1f1f3d";
});


//Frågorna för quizet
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



//Variabel förquizboxen
const questionElement = document.getElementById("nasta-fråga");
const answersElement = document.getElementById("svar-buttons");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nasta-btn");

//Visar fråga
function showQuestion() {

    nextButton.classList.add("hidden");

    feedbackElement.textContent = "";

    let question = questions[currentQuestion];

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Se resultat";
    } else {
        nextButton.textContent = "Nästa fråga";
    }

    questionElement.textContent = question.question;

    answersElement.innerHTML = "";

    if (question.type === "checkbox") {

        let submitButton = document.createElement("button");
        submitButton.textContent = "Kontrollera svar";
        submitButton.addEventListener("click", function() {

            let checkedAnswers = [];

            const checkboxes =
                answersElement.querySelectorAll("input[type='checkbox']");

            checkboxes.forEach(function(checkbox) {
                if (checkbox.checked) {
                    checkedAnswers.push(checkbox.value);
                }
            });

            let correctAnswers = question.correctAnswer;

            let isCorrect = 
                checkedAnswers.length === correctAnswers.length &&
                checkedAnswers.every(function(answer) {
                    return correctAnswers.includes(answer);
                });

            if (isCorrect) {
                score++;
                userAnswers.push(true);
                feedbackElement.textContent = "Rätt svar!";

            } else {
                userAnswers.push(false);
                feedbackElement.textContent = "Fel svar!";
            }

            nextButton.classList.remove("hidden");

            submitButton.disabled = true;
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
                    userAnswers.push(true);
                    
                    feedbackElement.textContent = "Rätt svar!";
                } 
                else {

                    userAnswers.push(false);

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


//Visa resultat
function showResult() {

    let percentage =
        (score / questions.length) * 100;

    questionElement.textContent =
        "Quizet är klart!";

    answersElement.innerHTML = "";

    if (percentage < 50) {

        feedbackElement.textContent =
            "Du fick " + score + " av " +
            questions.length +
            " rätt. Underkänt.";

        feedbackElement.style.color = "red";

    }
    else if (percentage <= 75) {

        feedbackElement.textContent =
            "Du fick " + score + " av " +
            questions.length +
            " rätt. Bra jobbat!";

        feedbackElement.style.color = "orange";

    }
    else {

        feedbackElement.textContent =
            "Du fick " + score + " av " +
            questions.length +
            " rätt. Riktigt bra jobbat!";

        feedbackElement.style.color = "green";

    }

    userAnswers.forEach(function(result, index) {

        let resultText = document.createElement("p");

        if (result) {
            resultText.textContent =
                "Fråga " + (index + 1) + " ✅";

        } else {
            resultText.textContent =
                "Fråga " + (index + 1) + " ❌";
        }

        answersElement.appendChild(resultText);

    });

    nextButton.classList.add("hidden");

}

//Nästa fråga
nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }
});

//Start av quiz


startBtn.addEventListener("click", function() {
    quizBox.classList.remove("hidden");
    startBtn.classList.add("hidden");

    showQuestion();
});



