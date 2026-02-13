function loginUser() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "") {
    alert("Please enter Email or Mobile number");
    return;
  }

  if (password === "") {
    alert("Please enter Password");
    return;
  }

  // Redirect to home page
  window.location.href = "home.html";
}
