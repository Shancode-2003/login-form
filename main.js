const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Dummy login check
  if(username === "admin" && password === "12345") {
    message.textContent = "✅ Login Successful!";
    message.className = "success";
  } else {
    message.textContent = "❌ Invalid Username or Password!";
    message.className = "error";
  }
});
