const form = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#loginButton");
const result = document.querySelector("#result");
const attemptsInfo = document.querySelector("#attemptsInfo");
const capsWarning = document.querySelector("#capsWarning");
const strengthBar = document.querySelector("#strengthBar");
const strengthText = document.querySelector("#strengthText");
const traceInfo = document.querySelector("#traceInfo");
const scanner = document.querySelector("#scanner");

const correctUsername = "admin";
const correctPassword = "1234";
const maxAttempts = 3;
const securityMessages = ["BIOMETRIC FAILED", "FIREWALL ACTIVE", "IP TRACKED"];

let wrongAttempts = 0;
let isLocked = false;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (isLocked) {
    return;
  }

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  runScan();
  setBusy(true);
  showResult("AUTHENTICATING...", "loading");

  window.setTimeout(() => {
    if (username === correctUsername && password === correctPassword) {
      wrongAttempts = 0;
      showResult("ACCESS GRANTED", "success");
      updateAttemptsInfo();
      updateTraceInfo("SESSION VERIFIED");
    } else {
      wrongAttempts += 1;
      showResult(`ACCESS DENIED // ${getRandomSecurityMessage()}`, "error");
      updateAttemptsInfo();
      updateTraceInfo(`TRACE IP: ${generateRandomIp()}`);

      if (wrongAttempts >= maxAttempts) {
        lockSystem();
      }
    }

    if (!isLocked) {
      setBusy(false);
    }
  }, 760);
});

passwordInput.addEventListener("input", updatePasswordStrength);
usernameInput.addEventListener("keyup", updateCapsLockWarning);
passwordInput.addEventListener("keyup", updateCapsLockWarning);
usernameInput.addEventListener("blur", hideCapsLockWarning);
passwordInput.addEventListener("blur", hideCapsLockWarning);

updatePasswordStrength();
updateTraceInfo(`TRACE IP: ${generateRandomIp()}`);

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
  isLocked = true;
  loginButton.disabled = true;
  loginButton.textContent = "Locked";
  usernameInput.disabled = true;
  passwordInput.disabled = true;
  showResult("SYSTEM LOCKED // TOO MANY FAILED ATTEMPTS", "error");
}

function setBusy(isBusy) {
  loginButton.disabled = isBusy;
  loginButton.textContent = isBusy ? "Scanning..." : "Login";
}

function runScan() {
  scanner.classList.remove("scan-active");
  void scanner.offsetWidth;
  scanner.classList.add("scan-active");
}

function updateCapsLockWarning(event) {
  const capsLockOn = event.getModifierState && event.getModifierState("CapsLock");
  capsWarning.hidden = !capsLockOn;
}

function hideCapsLockWarning() {
  capsWarning.hidden = true;
}

function updatePasswordStrength() {
  const password = passwordInput.value;
  const score = getPasswordScore(password);
  const labels = ["empty", "weak", "medium", "strong"];
  const widths = ["0%", "33%", "66%", "100%"];

  strengthBar.className = "";
  strengthBar.style.width = widths[score];

  if (score === 2) {
    strengthBar.classList.add("medium");
  }

  if (score === 3) {
    strengthBar.classList.add("strong");
  }

  strengthText.textContent = `Password strength: ${labels[score]}`;
}

function getPasswordScore(password) {
  if (!password) {
    return 0;
  }

  let score = 0;

  if (password.length >= 4) {
    score += 1;
  }

  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
    score += 1;
  }

  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) {
    score += 1;
  }

  return Math.min(score, 3);
}

function generateRandomIp() {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 256)).join(".");
}

function updateTraceInfo(message) {
  traceInfo.textContent = message;
}
