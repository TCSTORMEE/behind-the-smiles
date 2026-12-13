function checkAnswer(answer) {

let feedback = document.getElementById("feedback");

if (answer === true) {
feedback.innerHTML = "Correct! Mental health is just as important as physical health.";
} else {
feedback.innerHTML = "Not quite! Mental health is just as important as physical health.";
}

}