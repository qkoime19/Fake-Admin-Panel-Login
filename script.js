const form = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  result.textContent = "Credentials submitted.";
});
