
// ===============================
// MOBILE NAVIGATION MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// ===============================
// AUTOMATIC COPYRIGHT YEAR
// ===============================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();
