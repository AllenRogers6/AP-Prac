const buttonToSettings = document.getElementById("buttonToSettings");
const buttonToStats = document.getElementById("buttonToStats");

function sendToSettings() {
  window.location.href = "html/settings.html";
}

function sendToStats() {
  window.location.href = "html/stats.html";
}

buttonToSettings.addEventListener("click", sendToSettings);
buttonToStats.addEventListener("click", sendToStats);
