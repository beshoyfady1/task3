

function registerForm() {
    var userName = document.getElementById("userName").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirmPass = document.getElementById("confirmPass").value;
    var warnIcon = document.getElementById("warnIcon");
    var submit = document.getElementById("submit");
    submit.style.backgroundColor = "red";
    warnIcon.setAttribute("class", "alert alert-danger text-center");

    if (userName == "" && email == "" && pass == "" && confirmPass == "") {
        warnIcon.innerHTML = "Enter Valid Data";
        return false;
    } else if (userName.length <= 8 || userName.length >= 15) {
        warnIcon.innerHTML = "Enter from 8 letters to 15 in user name";
        return false;
    } else if (email.indexOf("@", 2) == -1 || email.indexOf(".com" , 3) == -1) {
        warnIcon.innerHTML = "Enter a valid email";
        return false;
    } else if (pass.length < 8) {
        warnIcon.innerHTML = "Enter strong password";
        return false;    
    } else if (confirmPass != pass) {
        warnIcon.innerHTML = "The confirmation password does not match.";
        return false;  
    } else {
        warnIcon.style.display = "none";
    }
}