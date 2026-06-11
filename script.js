const form = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const result = document.querySelector("#result");

const correctUsername = "admin";
const correctPassword = "1234";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === correctUsername && password === correctPassword) {
    showResult("ACCESS GRANTED", "success");
  } else {
    showResult("ACCESS DENIED", "error");
  }
});

function showResult(message, type) {
  result.textContent = message;
  result.className = `result ${type}`;
}
