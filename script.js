function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.remove("active");
}

// Close dropdown when clicking outside
document.addEventListener("click", function (event) {
  const navLinks = document.getElementById("navLinks");
  const menuIcon = document.querySelector(".menu-icon");

  const isClickInsideMenu = navLinks.contains(event.target);
  const isClickOnIcon = menuIcon.contains(event.target);

  if (!isClickInsideMenu && !isClickOnIcon) {
    navLinks.classList.remove("active");
  }
});

// Fix: navLinks must be defined here also
const navItems = document.querySelectorAll(".nav-links a");
const navLinks = document.getElementById("navLinks");

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// ---------------------------
// NETLIFY FORM SUBMISSION FIX
// ---------------------------
// Prevent redirect and send form correctly
document
  .querySelector("form[name='contact']")
  .addEventListener("submit", function (e) {
    e.preventDefault(); // Stop redirect and 404 issue

    const form = e.target;
    const formData = new FormData(form);

    fetch("/", {
      method: "POST",
      body: formData,
    })
      .then(() => {
        alert("Message sent successfully!");
        form.reset(); // Optional: clears form after submit
      })
      .catch(() => {
        alert("Oops! Something went wrong.");
      });
  });

// Current year in footer
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;
