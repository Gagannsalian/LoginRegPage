// Switch Login/Register
const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => container.classList.add("active"));
loginBtn.addEventListener("click", () => container.classList.remove("active"));


// =========================
// Notification Function
// =========================
function notify(msg, success = false) {
    const box = document.getElementById("notifyBox");
    box.style.background = success ? "#4CAF50" : "#ff4d4d";
    box.innerText = msg;
    box.style.display = "block";
    setTimeout(() => (box.style.display = "none"), 2500);
}



// =========================
// Auto Login on Page Refresh
// =========================
window.onload = () => {
    if (localStorage.getItem("loggedIn") === "true") {
        openWelcomePage();
        let savedName = localStorage.getItem("userName");
        document.getElementById("welcomeUser").innerText = "Hello, " + savedName;
    }
};



// =========================
// Register Validation
// =========================
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPass").value.trim();

    if (!name || !email || !pass) return notify("All fields are required!");

    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailFormat.test(email)) return notify("Invalid email format!");

    if (pass.length < 6) return notify("Password must be at least 6 characters!");

    // Save user data
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);

    notify("Registration Successful!", true);

    container.classList.remove("active");
});




// =========================
// Login Validation
// =========================
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPass").value.trim();

    let savedEmail = localStorage.getItem("userEmail");
    let savedPass = localStorage.getItem("userPass");
    let savedName = localStorage.getItem("userName");

    if (!email || !pass) return notify("All fields required!");

    if (email !== savedEmail || pass !== savedPass)
        return notify("Incorrect email or password!");

    // SUCCESS LOGIN
    notify("Login Successful!", true);

    document.getElementById("welcomeUser").innerText = "Hello, " + savedName;

    // Save login state
    localStorage.setItem("loggedIn", "true");

    openWelcomePage();
});




// =========================
// Open Welcome Page
// =========================
function openWelcomePage() {
    document.getElementById("container").style.display = "none";
    document.getElementById("welcomePage").style.display = "block";
}



// =========================
// Logout
// =========================
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("loggedIn");

    document.getElementById("welcomePage").style.display = "none";
    document.getElementById("container").style.display = "block";
});







// OPEN RESET POPUP
document.getElementById("forgotBtn").addEventListener("click", () => {
    document.getElementById("resetOverlay").style.display = "block";
    document.getElementById("resetBox").style.display = "block";
});

// CLOSE POPUP
document.getElementById("resetClose").addEventListener("click", () => {
    document.getElementById("resetOverlay").style.display = "none";
    document.getElementById("resetBox").style.display = "none";
});

// RESET PASSWORD
document.getElementById("resetSubmit").addEventListener("click", () => {
    let enteredEmail = document.getElementById("resetEmail").value.trim();
    let newPassword = document.getElementById("newPass").value.trim();

    let savedEmail = localStorage.getItem("userEmail");

    if (!enteredEmail || !newPassword) {
        return notify("All fields are required!");
    }

    if (enteredEmail !== savedEmail) {
        return notify("Email does not exist!");
    }

    if (newPassword.length < 6) {
        return notify("Password must be at least 6 characters!");
    }

    localStorage.setItem("userPass", newPassword);
    notify("Password reset successful!", true);

    // close popup
    document.getElementById("resetOverlay").style.display = "none";
    document.getElementById("resetBox").style.display = "none";
});
