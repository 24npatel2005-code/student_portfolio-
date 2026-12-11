
// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Certificate Full Screen Modal
const modal = document.getElementById("certModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

// Open certificate
document.querySelectorAll(".cert-img").forEach(function(img) {
    img.addEventListener("click", function() {
        modal.style.display = "flex";
        modalImg.src = this.src;
    });
});

// Close certificate
closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Close when clicking outside the certificate
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Close using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});
