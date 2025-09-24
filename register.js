document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const userData = {
    lrn: document.getElementById("lrn").value,
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    section: document.getElementById("section").value,
    mobile: document.getElementById("mobile").value,
    validId: document.getElementById("validId").value,
    picture: document.getElementById("picture").files[0]?.name || "No file uploaded",
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  // Save sa localStorage (demo purpose lang)
  localStorage.setItem("userData", JSON.stringify(userData));

  alert("Account created successfully! You can now login.");
  window.location.href = "login.html";
});
