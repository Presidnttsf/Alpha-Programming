
const BASE_URL = "https://dummyjson.com/users?limit=100";

async function getData(url) {
    try {
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();
        return data.users;

    } catch (error) {
        console.log(error.message);
    }
}

let usersData = await getData(BASE_URL);

let display = document.getElementById("display");
let search = document.getElementById("search");
let byAge = document.getElementById("byAge");
let ageInput = document.getElementById("ageInput");


// Function to display users
function displayUsers(users) {

    display.innerHTML = "";

    users.map((user, i) => {
        display.innerHTML += `
        <div class="card">
            <p>${i+1}: ${user.firstName} ${user.lastName}</p>
            <p>Age: ${user.age}</p>
            <img src=${user.image} alt=${user.firstName}/>
        </div>
        `;
    });
}

// Search function
function searchUsers() {
    // console.log("search funtion triggered")
    let searchText = search.value.toLowerCase();
    
    let filteredArr = usersData.filter((user) => {

        return user.firstName.toLowerCase().includes(searchText) ||
               user.lastName.toLowerCase().includes(searchText);

    });


    displayUsers(filteredArr);
    
}

// Display all users initially
displayUsers(usersData);

function displayByAge(users, age){
    let filteredByAge = users.filter((user)=>{

        return user.age >= age;
    });
    displayUsers(filteredByAge);
}



// Search while typing
search.addEventListener("input", searchUsers);
byAge.addEventListener("click", ()=>displayByAge(usersData, Number(ageInput.value)))
