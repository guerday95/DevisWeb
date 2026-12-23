
/* =========================================
   DEVISWEB - NAVIGATION
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Vérification des éléments
  if (!menuToggle || !navLinks) {
    return;
  }

  // Ouvrir ou fermer le menu
  menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

  });


  // Fermer le menu après un clic sur un lien
  const links = navLinks.querySelectorAll("a");

  links.forEach(function (link) {

    link.addEventListener("click", function () {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Ouvrir le menu");

      menuToggle.textContent = "☰";

    });

  });


  // Fermer le menu avec la touche Echap
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Ouvrir le menu");

      menuToggle.textContent = "☰";

    }

  });


  // Fermer le menu si on clique en dehors
  document.addEventListener("click", function (event) {

    const clickInsideMenu = navLinks.contains(event.target);
    const clickOnButton = menuToggle.contains(event.target);

    if (!clickInsideMenu && !clickOnButton) {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Ouvrir le menu");

      menuToggle.textContent = "☰";

    }

  });

});
