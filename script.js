document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const email = document.getElementById("email").value.trim()
  const password = document.getElementById("password").value.trim()
  const error = document.getElementById("error")

  if (email === "lomaa@gmail.com" && password === "lomaa@it") {
    window.location.href = "https://lomaait.com/"
  } else {
    error.textContent = "Invalid email or password"
  }
})
