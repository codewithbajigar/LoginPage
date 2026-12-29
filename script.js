const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "😊";
    } else {
        password.type = "password";
        togglePassword.textContent = "🫡";
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (emailValue === "" || passwordValue === "") {
        message.style.color = "#ffb3b3";
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailValue.includes("@")) {
        message.style.color = "#ffb3b3";
        message.textContent = "Enter a valid email.";
        return;
    }

    message.style.color = "#90ee90";
    message.textContent = "Login Successful!";
});