
// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Add smooth navigation when a menu item is clicked
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// Reveal sections when they enter the screen
const sections = document.querySelectorAll(".section, .quote-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// Display the current year in the footer
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `Created with respect and admiration | ${new Date().getFullYear()}`;
}
