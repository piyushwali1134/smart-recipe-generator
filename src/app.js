// Smart Recipe Generator - Main JavaScript File
console.log("Smart Recipe Generator app loaded!");

// This function will display a welcome message
function showWelcomeMessage() {
  const appElement = document.getElementById("app");
  if (appElement) {
    const welcomeMsg = document.createElement("p");
    welcomeMsg.textContent = "Recipe app is working!";
    welcomeMsg.style.color = "green";
    welcomeMsg.style.textAlign = "center";
    appElement.appendChild(welcomeMsg);
  }
}

// Call the function when the page loads
document.addEventListener("DOMContentLoaded", showWelcomeMessage);
