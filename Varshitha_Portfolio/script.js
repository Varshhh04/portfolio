// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});


// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// ===============================
// Typing Animation
// ===============================

const textArray = [
    "Computer Science Engineering Graduate",
    "Android Developer",
    "Java Developer",
    "Machine Learning Enthusiast",
    "Software Developer"
];

const typingText = document.querySelector(".typing-text");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentText = textArray[textIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentText.substring(0, charIndex++);

        if (charIndex > currentText.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentText.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            textIndex++;

            if (textIndex >= textArray.length) {

                textIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();


// ===============================
// Reveal Animation
// ===============================

const revealElements =
    document.querySelectorAll(
        ".card,.project-card,.timeline-item,.certificate-card,.contact-card"
    );

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// ===============================
// Navbar Active Link
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Animated Counter
// ===============================

const counters = document.querySelectorAll(".card h3");

counters.forEach(counter => {

    const target = counter.innerText;

    if (isNaN(target)) return;

    let count = 0;

    const update = () => {

        const increment = target / 60;

        if (count < target) {

            count += increment;

            counter.innerText =
                Math.ceil(count);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target;

        }

    };

    update();

});


// ===============================
// Cursor Glow Effect
// ===============================

const body = document.body;

body.addEventListener("mousemove", e => {

    body.style.backgroundPosition =
        `${e.clientX / 50}px ${e.clientY / 50}px`;

});


// ===============================
// Loading Animation
// ===============================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


// ===============================
// Image Hover Zoom
// ===============================

document.querySelectorAll(".project-card img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.08)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});


// ===============================
// Console Message
// ===============================

console.log(
    "%cWelcome to Varshitha's Portfolio 🚀",
    "color:#38bdf8;font-size:20px;font-weight:bold;"
);