
// 1. Welcome Button Function

function showMessage() {
    alert("Welcome to Deepthi's Portfolio!");
}


// 2. Typing Animation

const roles = [
    "AI & ML Student",
    "Web Developer",
    "Technology Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing");

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// 3. Scroll Animation

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
});


// 4. Current Year

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// 5. Mouse Movement 3D Effect

document.addEventListener("mousemove", (event) => {

    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    document.body.style.setProperty("--mouse-x", x + "deg");
    document.body.style.setProperty("--mouse-y", -y + "deg");

});
