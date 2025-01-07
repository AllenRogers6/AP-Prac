const backButton = document.getElementById("backButton");

function sendToIndex() {
  window.location.href = "../index.html";
}

function showTimer() {
  const timer2 = document.getElementById("timer2");
  timer2.style.display = "flex";
}

function removeTimer() {
  const timer2 = document.getElementById("timer2");
  timer2.style.display = "none";
}

function timerRelated() {
  window.addEventListener("DOMContentLoaded", function () {
    const timerCheckBox = document.getElementById("timerCheckBox");
    const timer = localStorage.getItem("timer");
    let amountOfTimerHrs = document.getElementById("amountOfTimerHrs");
    let amountOfTimerMins = document.getElementById("amountOfTimerMins");
    const questionCount = document.getElementById("questionCount");
    let hours;
    let minutes;
    let totalTime;
    let numQuestions;

    if (timerCheckBox) {
      if (timer === "on") {
        showTimer();
        timerCheckBox.checked = true;
        amountOfTimerHrs.textContent = localStorage.getItem("hours");
        amountOfTimerMins.textContent = localStorage.getItem("minutes");
      } else {
        removeTimer();
        timerCheckBox.checked = false;
        localStorage.removeItem("minutes");
        localStorage.removeItem("hours");
        localStorage.removeItem("totalTime");
      }
      timerCheckBox.addEventListener("change", () => {
        if (timerCheckBox.checked) {
          showTimer();
          localStorage.setItem("timer", "on");
        } else {
          removeTimer();
          localStorage.setItem("timer", "off");
          localStorage.removeItem("minutes");
          localStorage.removeItem("hours");
          localStorage.removeItem("totalTime");
        }
      });
    }

    amountOfTimerMins.addEventListener("change", () => {
      minutes = parseInt(amountOfTimerMins.value, 10) || 0;
      localStorage.setItem("minutes", minutes);
      if (isNaN(totalTime)) {
        totalTime = minutes * 60;
      } else {
        totalTime = totalTime + minutes * 60;
      }
      localStorage.setItem("totalTime", totalTime);
    });

    amountOfTimerHrs.addEventListener("change", () => {
      hours = parseInt(amountOfTimerHrs.value, 10) || 0;
      localStorage.setItem("hours", hours);
      if (!minutes) {
        totalTime = hours * 3600;
      } else {
        totalTime = totalTime + hours * 3600;
      }
      localStorage.setItem("totalTime", totalTime);
    });

    questionCount.addEventListener("change", () => {
      if (!questionCount.value) {
        numQuestions = 10;
      } else {
        numQuestions = questionCount.value;
      }
      localStorage.setItem("questionCount", numQuestions);
    });
  });
}

backButton.addEventListener("click", sendToIndex);
timerRelated();
