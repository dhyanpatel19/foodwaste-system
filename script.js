// Redirect to dashboard if already logged in
if (localStorage.getItem("isLoggedIn") === "true" && window.location.pathname.includes("index.html")) {
  window.location.href = "home.html";
}

// Handle login form
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (!form) return; // Only run if on login page

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    const correctUser = "admin";
    const correctPass = "Admin@123";

    if (username === correctUser && password === correctPass) {
      localStorage.setItem("isLoggedIn", "true");
      message.style.color = "green";
      message.innerText = "Login successful! Redirecting...";
      setTimeout(() => (window.location.href = "home.html"), 1500);
    } else {
      message.style.color = "red";
      message.innerText = "Invalid username or password!";
    }
  });
});
