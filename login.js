document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        emailError.innerText = "Invalid email format";
        valid = false;
    } else emailError.innerText = "";

    if (password.value.length < 1) {
        passwordError.innerText = "Password is required";
        valid = false;
    } else passwordError.innerText = "";

    if (valid) alert("Login successful (frontend only)");
});
