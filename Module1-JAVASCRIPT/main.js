console.log("Welcome to the Community Portal");

window.onload = function () {
    alert("Page fully loaded!");
};

let events = [
    { id: 1, name: "Music Night", category: "music", seats: 5 },
    { id: 2, name: "Dance Show", category: "dance", seats: 3 },
    { id: 3, name: "Sports Meet", category: "sports", seats: 10 }
];

const eventContainer = document.getElementById("eventContainer");
const filter = document.getElementById("categoryFilter");

function displayEvents(list) {
    eventContainer.innerHTML = "";

    list.forEach(event => {
        if (event.seats <= 0) return;

        let card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <p>Seats: ${event.seats}</p>
            <button onclick="register(${event.id})">Register</button>
        `;

        eventContainer.appendChild(card);
    });
}

function register(id) {
    try {
        let event = events.find(e => e.id === id);

        if (!event) throw "Event not found!";
        if (event.seats <= 0) throw "No seats available!";

        event.seats--; 

        alert("Successfully registered for " + event.name);

        displayEvents(events);

    } catch (error) {
        console.log("Error:", error);
    }
}

filter.onchange = function () {
    let value = this.value;

    if (value === "all") {
        displayEvents(events);
    } else {
        displayEvents(events.filter(e => e.category === value));
    }
};

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = this.elements["username"].value;
    let email = this.elements["email"].value;

    if (!name || !email) {
        alert("Please fill all fields!");
        return;
    }

    console.log("User:", name, email);
    alert("Form submitted successfully!");
});

function EventClass(name, seats) {
    this.name = name;
    this.seats = seats;
}

EventClass.prototype.checkAvailability = function () {
    return this.seats > 0;
};

let e = new EventClass("Music Night", 5);

console.log(Object.entries(e));
console.log(e.checkAvailability());

const eventObj = { name: "Music", seats: 10 };

const { name, seats } = eventObj;

const newList = [...events];

function greet(user = "Guest") {
    return "Hello " + user;
}

console.log(greet());

async function loadEvents() {
    try {
        console.log("Loading events...");

        let response = await fetch("https://jsonplaceholder.typicode.com/posts");
        let data = await response.json();

        console.log("Fetched Data:", data);

    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

loadEvents();

function sendRegistration() {
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify({
            name: "User",
            event: "Music Night"
        }),
        headers: {
            "Content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => console.log("Success:", data))
    .catch(err => console.log("Error:", err));
}

sendRegistration();

$("#registerBtn").click(function () {
    alert("Registered using jQuery!");
});

$(".event-card").fadeIn();

displayEvents(events);