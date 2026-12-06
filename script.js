
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// OPEN AND CLOSE MOBILE MENU
menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER SELECTING A LINK
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// CHECK PROFILE IMAGE
const profileImage = document.getElementById("profileImage");

profileImage.addEventListener("error", function () {
  console.error("Profile image not found. Check that regie.jpg is in the same folder as index.html.");
  this.alt = "Profile image unavailable. Please check the regie.jpg file.";
});
