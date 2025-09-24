<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Login - E-Log Book</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<header>
  <h1>Login</h1>
</header>

<main>
  <section id="login">
    <form id="loginForm">
      <label for="username">Username:</label>
      <input type="text" id="username" required>

      <label for="password">Password:</label>
      <input type="password" id="password" required>

      <button type="submit">Login</button>
    </form>
    <p>No account yet? <a href="welcome.html">Register here</a></p>
  </section>
</main>

<script>
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e){
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === username && u.password === password);

  if(!user){
    alert("Invalid username or password!");
    return;
  }

  // Save logged in user info
  localStorage.setItem("loggedInUser", user.name);
  localStorage.setItem("loggedInUserRole", user.role);

  alert(`Welcome, ${user.name}!`);

  // Redirect based on role
  if(user.role === "Student") {
    window.location.href = "student_dashboard.html";
  } else if(user.role === "Teacher") {
    window.location.href = "teacher_dashboard.html";
  } else if(user.role === "Admin") {
    window.location.href = "admin_dashboard.html";
  } else {
    // fallback
    window.location.href = "dashboard.html";
  }
});
</script>

</body>
</html>