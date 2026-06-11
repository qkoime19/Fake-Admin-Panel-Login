const form = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#loginButton");
const result = document.querySelector("#result");
const attemptsInfo = document.querySelector("#attemptsInfo");

const correctUsername = "admin";
const correctPassword = "1234";
const maxAttempts = 3;
const securityMessages = ["BIOMETRIC FAILED", "FIREWALL ACTIVE", "IP TRACKED"];

let wrongAttempts = 0;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === correctUsername && password === correctPassword) {
    wrongAttempts = 0;
    showResult("ACCESS GRANTED", "success");
    updateAttemptsInfo();
  } else {
    wrongAttempts += 1;
    showResult(`ACCESS DENIED // ${getRandomSecurityMessage()}`, "error");
    updateAttemptsInfo();

    if (wrongAttempts >= maxAttempts) {
      lockSystem();
    }
  }
});

function showResult(message, type) {
  result.textContent = message;
  result.className = `result ${type}`;
}

function getRandomSecurityMessage() {
  const index = Math.floor(Math.random() * securityMessages.length);
  return securityMessages[index];
}

function updateAttemptsInfo() {
  const attemptsRemaining = Math.max(maxAttempts - wrongAttempts, 0);
  attemptsInfo.textContent = `Attempts remaining: ${attemptsRemaining}`;
}

function lockSystem() {
  loginButton.disabled = true;
  usernameInput.disabled = true;
  passwordInput.disabled = true;
  showResult("SYSTEM LOCKED // TOO MANY FAILED ATTEMPTS", "error");
}
