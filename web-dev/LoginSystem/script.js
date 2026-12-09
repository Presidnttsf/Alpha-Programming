function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);


let form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Check credentials
    if (username === "admin" && password === "12345") {
        alert("Login Successful!");
		window.location.href = "dashboard.html";
    } else if(username != "admin" && password != "12345"){
		alert("Invalid Username and password!");
	}else if(password != "12345"){
		alert("Invalid password!");
	}else if(username != "admin") {
        alert("Invalid Username!");
    }

});
