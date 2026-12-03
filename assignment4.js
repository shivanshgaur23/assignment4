// Console Quiz Game
// Paste this whole file into the browser console and press Enter.

// 1. Quiz questions array: each item has a question and its correct answer
const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language is used to add interactivity to web pages?", answer: "javascript" },
  { question: "What does CSS stand for? (Cascading Style ___)", answer: "sheets" },
  { question: "Which HTML tag is used to create a hyperlink?", answer: "a" },
  { question: "How many days are there in a leap year?", answer: "366" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  // 4. Loop through each question
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Prompt for user input
    let userInput = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" +
      quizQuestions[i].question
    );

    // Handle Cancel button (prompt returns null)
    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize input and answer
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7. Check the answer
    if (userAnswer === correctAnswer) {
      score++;
      // 8. Immediate feedback
      alert("Correct! 🎉");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // 9. Final score
  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();