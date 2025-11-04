// header.js
// Automatically highlights the active nav link based on current page filename
document.addEventListener("DOMContentLoaded", function () {
  try {
    var navLinks = document.querySelectorAll(
      ".main-nav .nav-link, .mobile-menu .nav-link"
    );
    if (!navLinks || navLinks.length === 0) return;

    // Get current page filename, e.g., 'about.html' or '' for index
    var path = window.location.pathname.replace(/\\\\/g, "/");
    var parts = path.split("/");
    var file = parts.pop() || parts.pop(); // handle trailing slash
    if (!file) file = "index.html";

    navLinks.forEach(function (link) {
      // Remove any existing active classes
      link.classList.remove("active");

      // Resolve link href to filename only
      var href = link.getAttribute("href");
      if (!href) return;
      var hrefParts = href.split("/");
      var hrefFile = hrefParts[hrefParts.length - 1] || "index.html";

      if (hrefFile === file) {
        link.classList.add("active");
      }
    });
  } catch (e) {
    // Fail silently
    console.error("header.js error:", e);
  }

  // Mobile menu toggle functionality
  try {
    var mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    var mobileMenu = document.querySelector(".mobile-menu");

    if (mobileMenuToggle && mobileMenu) {
      mobileMenuToggle.addEventListener("click", function () {
        var isExpanded =
          mobileMenuToggle.getAttribute("aria-expanded") === "true";

        // Toggle menu visibility
        mobileMenu.classList.toggle("show");

        // Toggle hamburger animation
        mobileMenuToggle.classList.toggle("active");

        // Update aria-expanded attribute
        mobileMenuToggle.setAttribute("aria-expanded", !isExpanded);
      });

      // Close menu when clicking on a link
      var mobileNavLinks = mobileMenu.querySelectorAll(".nav-link");
      mobileNavLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          mobileMenu.classList.remove("show");
          mobileMenuToggle.classList.remove("active");
          mobileMenuToggle.setAttribute("aria-expanded", "false");
        });
      });

      // Close menu when clicking outside
      document.addEventListener("click", function (event) {
        if (
          !mobileMenuToggle.contains(event.target) &&
          !mobileMenu.contains(event.target)
        ) {
          mobileMenu.classList.remove("show");
          mobileMenuToggle.classList.remove("active");
          mobileMenuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }
  } catch (e) {
    console.error("Mobile menu error:", e);
  }
});
