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


let count = 0;

let buttons = document.querySelectorAll(".addCart");

let cartCount = document.getElementById("cartCount");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        count++;

        cartCount.textContent = count;

    });

});



let cards = document.querySelectorAll(".service-cards");

let descriptions = [
    "Choose your favorite roses and colors for a beautiful bouquet.",
    "Get your flowers delivered quickly and safely to your home.",
    "Send your loved ones a special message with a greeting card.",
    "Make your flower gift more beautiful with elegant packaging.",
    "Pay for your orders safely and easily.",
    "Beautiful wedding decorations with fresh flowers.",
    "Learn how to keep your flowers fresh and healthy.",
    "Create beautiful flower arrangements for every occasion."
];

cards.forEach(function(card, index) {

    card.addEventListener("mouseenter", function() {

        let info = document.createElement("div");

        info.innerText = descriptions[index];
        info.classList.add("card-info");

        info.style.background = "transparent";
        info.style.color = "#814a61";
        info.style.padding = "15px";
        info.style.position = "absolute";
        info.style.bottom = "100%";
        info.style.left = "50%";
        info.style.transform = "translateX(-50%)";
        info.style.width = "280px";
        info.style.fontSize = "20px";
        info.style.fontWeight = "bold";
        info.style.textAlign = "center";
        info.style.textShadow = "0 0 8px rgba(255,255,255,0.9)";
        info.style.backdropFilter = "blur(5px)";
        info.style.borderRadius = "12px";
        info.style.zIndex = "10";

        card.appendChild(info);

    });

    card.addEventListener("mouseleave", function() {

        let info = card.querySelector(".card-info");

        if (info) {
            info.remove();
        }

    });

});