document.addEventListener("DOMContentLoaded", function() {

    // SIGN UP
    var signupForm = document.getElementById("signupForm");

    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var name = document.getElementById("signupName").value;
        var email = document.getElementById("signupEmail").value;
        var password = document.getElementById("signupPassword").value;

        // Save in localStorage
        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Signup successful!");
    });


    // LOGIN
    var loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        var email = document.getElementById("loginEmail").value;
        var password = document.getElementById("loginPassword").value;

        var savedEmail = localStorage.getItem("email");
        var savedPassword = localStorage.getItem("password");

        if(email === savedEmail && password === savedPassword){
            alert("Login successful!");
            window.location.href = "home.html";
        } else {
            alert("Invalid email or password!");
        }
    });

});