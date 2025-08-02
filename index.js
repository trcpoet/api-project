// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"
const userListEl = document.querySelector('.user-list');


async function main() {
    const users = await fetch("https://jsonplaceholder.typicode.com/users");
    const usersData = await users.json();
    //How to convert every object in the usersData into HTML? 
    //We use map()
    userListEl.innerHTML = usersData.map((user) => userHTML(user)).join("");
}

main();

function showUserPosts(id) {
    console.log(window.location);
    //How to reroute to a new page in Vanilla JS
    localStorage.setItem("id", id);
    // saving the ID and rerouting to a new page 
    window.location.href = `${window.location.origin}/user.html`
    console.log(id);
}
// passing in the click listener and current userID we're on 

function userHTML(user) {
    return  `<div class="user-card" onclick="showUserPosts(${user.id})"> 
    <div class="user-card__container">
        <h3>${user.name}</h3>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p><b>Website:</b> <a href="https://${user.website}" target="_blank">
                ${user.website}
                </a></p>
        </div>
    </div>`
}