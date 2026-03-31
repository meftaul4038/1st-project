// Switch forms
function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}

function showLogin() {
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// Simple storage (browser only)
let users = {};

// Register
document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;
    let msg = document.getElementById("regMsg");

    if(users[user]){
        msg.style.color = "red";
        msg.innerText = "User already exists!";
    } else {
        users[user] = pass;
        msg.style.color = "lightgreen";
        msg.innerText = "Registration successful!";
    }
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    let msg = document.getElementById("loginMsg");

    if(users[user] && users[user] === pass){
        msg.style.color = "lightgreen";
        msg.innerText = "Login successful!";
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid credentials!";
    }
});