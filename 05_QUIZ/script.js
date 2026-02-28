document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const restartBtn = document.getElementById("restart-btn");
  const nextBtn = document.getElementById("next-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");
  const feedback = document.getElementById("feedback");

  const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote Hamlet?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  // Start Quiz
  startBtn.addEventListener("click", startQuiz);

  // Next Question
  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  // Restart Quiz
  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    startQuiz();
  });

  function startQuiz() {
    startBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    choicesList.innerHTML = "";
    feedback.textContent = "";
    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");

    currentQuestion.choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.classList.add("choice");
      li.addEventListener("click", () => selectAnswer(li, choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(selectedLi, selectedChoice) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    const allChoices = choicesList.querySelectorAll("li");

    // Disable all choices and apply styles
    allChoices.forEach((li) => {
      li.classList.add("disabled");

      if (li.textContent === correctAnswer) {
        li.classList.add("correct");
      }

      if (li === selectedLi && selectedChoice !== correctAnswer) {
        li.classList.add("wrong");
      }
    });

    // Highlight selected choice
    selectedLi.classList.add("selected");

    // Update score and show feedback
    if (selectedChoice === correctAnswer) {
      score++;
      feedback.textContent = "✅ Correct!";
      feedback.style.color = "#4caf50";
    } else {
      feedback.textContent = `❌ Incorrect. Correct answer: ${correctAnswer}`;
      feedback.style.color = "#e53935";
    }

    feedback.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }
});
