// =====================================
// Smooth Scrolling
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// =====================================
// Navbar Shadow on Scroll
// =====================================

window.addEventListener("scroll", () => {

    const nav = document.querySelector(".navbar");

    if (window.scrollY > 80) {
        nav.classList.add("shadow");
    } else {
        nav.classList.remove("shadow");
    }

});


// =====================================
// Animated Counter
// =====================================

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    const target = Number(counter.dataset.target);
    let current = 0;

    const increment = target / 120;

    function update() {

        current += increment;

        if (current < target) {

            counter.innerText = Math.ceil(current);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target;

        }

    }

    update();

}

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


// =====================================
// Fade Up Animation
// =====================================

const fadeItems = document.querySelectorAll(".fade-up");

const fadeObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

fadeItems.forEach(item => {

    fadeObserver.observe(item);

});


// =====================================
// Dark Mode
// =====================================

const darkToggle = document.querySelector("#darkMode");

if (darkToggle) {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-theme");

    }

    darkToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        if (document.body.classList.contains("dark-theme")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    });

}


// =====================================
// Active Navigation Menu
// =====================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =====================================
// Hero Image 3D Effect
// =====================================

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    window.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;

        heroImage.style.transform =
            `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg)`;

    });

}


// =====================================
// Scroll To Top Button
// =====================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "scrollTop";

document.body.appendChild(topButton);

topButton.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0b3d91;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 10px 25px rgba(0,0,0,.2);
z-index:999;
transition:.3s;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// Footer Year
// =====================================

const footerYear = document.querySelector("#year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}