function showTime() {
    let now = new Date();

    let time = now.toLocaleTimeString();
    let date = now.toLocaleDateString();

    console.log("Date: " + date);
    console.log("Time: " + time);
}

setInterval(showTime, 1000);



let btn = document.getElementById("changeBtn");

btn.addEventListener("click", function() {
    btn.innerHTML = "Thank You! 🌸";
});


window.addEventListener("load", function() {
    alert("Welcome to our Flower Shop! 🌸");
});


let visits = localStorage.getItem("visits");

if (visits === null) {
    visits = 1;
} else {
    visits = Number(visits) + 1;
}

localStorage.setItem("visits", visits);

console.log("Your visits: " + visits);



let now = new Date();

let day = now.toLocaleDateString("en-US", {
    weekday: "long"
});

let hour = now.getHours();

if (hour < 12) {
    alert("Good Morning! 🌸 Today is " + day);
} 
else if (hour < 18) {
    alert("Good Afternoon! 🌷 Today is " + day);
} 
else {
    alert("Good Evening! 🌹 Today is " + day);
}



let hourNow = new Date().getHours();

if (hourNow < 12) {
    document.title = "Good Morning 🌸";
} 
else if (hourNow < 18) {
    document.title = "Welcome to Flower Shop 🌷";
} 
else {
    document.title = "Good Evening 🌹";
}


let shopBtn = document.getElementById("changeBtn");

shopBtn.addEventListener("click", function() {
    alert("Welcome! Choose your favorite flowers 🌸");
});

