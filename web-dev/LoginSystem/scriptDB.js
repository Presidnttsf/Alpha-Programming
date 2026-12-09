let users = [
    { username: "rahul", password: "12345" },
    { username: "priya", password: "abc123" },
    { username: "amit", password: "pass123" },
    { username: "sneha", password: "hello123" },
    { username: "rohit", password: "test123" }
];

let form = document.getElementById("loginForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        let result = users.filter((user) => {

            return user.username === username &&
                   user.password === password;

        });

        if (result.length > 0) {

            alert("Login Successful!");
            window.location.href = "dashboard.html";

        } else {

            alert("Invalid Username or Password!");

        }

    });

}