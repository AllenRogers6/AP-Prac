const startButton = document.getElementById("startButton");
const backButtonFromZone = document.getElementById("backButtonFromZone");

function sendToTestScreen() {
  window.location.href = "../html/testZone.html";
}

function displayNotifs() {
  const notifyExit = document.getElementById("notifyExit");
  notifyExit.style.display = "block";
}

function removeNotifs() {
  const notifyExit = document.getElementById("notifyExit");
  notifyExit.style.display = "none";
}

function sendToIndexFromZone() {
  const accept = document.getElementById("accept");
  const decline = document.getElementById("decline");

  console.log("hi");

  window.addEventListener("DOMContentLoaded", function () {
    backButtonFromZone.addEventListener("click", function () {
      displayNotifs();

      accept.addEventListener("click", function () {
        window.location.href = "../index.html";
      });

      decline.addEventListener("click", function () {
        removeNotifs();
      });
    });
  });
}

async function loadQuestions() {
  try {
    const response = await fetch("http://localhost:5000/questions");
    const questions = await response.json();
    const container = document.getElementById("questions-container");

    questions.forEach((q) => {
      const questionDiv = document.createElement("div");
      questionDiv.className = "question";

      const questionText = document.createElement("p");
      questionText.textContent = q.text;
      questionDiv.appendChild(questionText);

      if (q.type === "short_answer") {
        const inputField = document.createElement("input");
        inputField.type = "text";
        inputField.name = `question-${q.id}`;
        questionDiv.appendChild(inputField);
      }

      container.appendChild(questionDiv);
    });
  } catch (error) {
    console.error("Error loading questions:", error);
  }
}

function timeFormatter(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function startTimer() {
  window.addEventListener("DOMContentLoaded", function () {
    let timer2;
    let totalTime = localStorage.getItem("totalTime");
    let hours = localStorage.getItem("hours");
    let minutes = localStorage.getItem("minutes");
    const countdown = document.getElementById("countdown");
    clearInterval(timer2);

    if (!totalTime || isNaN(totalTime)) {
      countdown.textContent = "No time given.";
      return;
    }

    timer2 = setInterval(() => {
      if (totalTime <= 0) {
        clearInterval(timer2);
        countdown.textContent = `Time Left: ${timeFormatter(totalTime)}`;
        console.log(totalTime);
      } else {
        countdown.textContent = `Time Left: ${timeFormatter(totalTime)}`;
        totalTime--;
        console.log(totalTime);
      }
    }, 1000);
  });
}

function setQuestionCount() {
  window.addEventListener("DOMContentLoaded", function () {
    let questionCount = localStorage.getItem("questionCount");
    const questionNumbers = document.getElementById("questionNumbers");

    if (!questionCount || isNaN(questionCount)) {
      alert("No question amount given. Cannot start test with 0 questions.");
      window.location.href = "../html/settings.html";
      return;
    } else {
      questionNumbers.textContent = `Question 1/${questionCount}`;
    }
  });
}

function showTimerAndQuestionCount() {
  let questionCount = localStorage.getItem("questionCount");
  let totalTime = localStorage.getItem("totalTime");
  let hours = localStorage.getItem("hours");
  let minutes = localStorage.getItem("minutes");
  const questionNumber = document.getElementById("questionNumber");
  const timerCount = document.getElementById("timerCount");
  const startContainer = document.getElementById("startContainer");

  if (!questionCount || isNaN(questionCount)) {
    questionNumber.textContent = `No question amount given.`;
    startContainer.style.display = "none";
  } else {
    questionNumber.textContent = `Number of questions: ${questionCount}`;
  }

  if (!totalTime || isNaN(totalTime)) {
    timerCount.textContent = `No time given.`;
  } else {
    timerCount.textContent = `Time: hours (${hours}), minutes (${minutes}), total time in seconds (${totalTime})`;
  }
}

setQuestionCount();
//loadQuestions();
startTimer();
sendToIndexFromZone();
showTimerAndQuestionCount();
startButton.addEventListener("click", sendToTestScreen);
