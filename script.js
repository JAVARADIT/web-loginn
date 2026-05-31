document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "admin" && password === "12345") {
    window.location.href = "index.html";
  } else {
    alert("Username atau Password Salah!");
  }
});
