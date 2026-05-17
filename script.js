// ================= DOM READY EVENT =================
// Ensures the script runs only after the HTML is fully loaded
document.addEventListener('DOMContentLoaded', function () {

  // Select the navbar element
  const navbar = document.querySelector('.custom-navbar');

  // If navbar is not found, stop execution (prevents errors)
  if (!navbar) return;

  // ================= NAVBAR SCROLL EFFECT =================
  // Adds background color / shadow when user scrolls down
  window.addEventListener('scroll', function () {

    // If page is scrolled more than 50px
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled'); // Add CSS class
    } else {
      navbar.classList.remove('scrolled'); // Remove CSS class
    }

  });

  // ================= SMOOTH SCROLL NAVIGATION =================
  // Select all navigation links
  document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function (e) {

      // Prevent default jump behavior
      e.preventDefault();

      // Get the target section ID from href (e.g., #about, #projects)
      const target = document.querySelector(this.getAttribute('href'));

      // Smooth scroll to the section if it exists
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth' // smooth animation
        });
      }

    });

  });

});