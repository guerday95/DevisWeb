
/* =========================================
   DEVISWEB - SCRIPT PRINCIPAL
   ========================================= */

// Numéro WhatsApp officiel de DevisWeb.
// Format international sans + ni espaces.

const WHATSAPP_NUMBER = "33699478925";


document.addEventListener("DOMContentLoaded", function () {

  /* =========================================
     1. ANNEE AUTOMATIQUE
  ========================================= */

  const currentYear =
    document.getElementById("currentYear");

  if (currentYear) {

    currentYear.textContent =
      new Date().getFullYear();

  }


  /* =========================================
     2. VERIFICATION DU NUMERO WHATSAPP
  ========================================= */

  const isWhatsAppNumberConfigured =
    WHATSAPP_NUMBER !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER);


  /* =========================================
     3. BOUTONS WHATSAPP DEVISWEB
  ========================================= */

  const whatsappButtons =
    document.querySelectorAll("[data-whatsapp]");

  whatsappButtons.forEach(function (button) {

    if (isWhatsAppNumberConfigured) {

      const welcomeMessage =
        "Bonjour DevisWeb, je souhaite obtenir " +
        "des informations sur vos services " +
        "de création de sites internet.";

      const whatsappUrl =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(welcomeMessage);

      button.href = whatsappUrl;

      button.target = "_blank";

      button.rel = "noopener noreferrer";

    } else {

      button.addEventListener("click", function (event) {

        event.preventDefault();

        alert(
          "Le numéro WhatsApp de DevisWeb " +
          "n'est pas correctement configuré."
        );

      });

    }

  });


  /* =========================================
     4. FORMULAIRE RAPIDE DE LA PAGE ACCUEIL
  ========================================= */

  const contactForm =
    document.querySelector("[data-whatsapp-form]");

  if (!contactForm) return;

  const status =
    contactForm.querySelector(".form-status");

  const submitButton =
    contactForm.querySelector('button[type="submit"]');


  /* =========================================
     5. AFFICHAGE DES MESSAGES
  ========================================= */

  function showStatus(message, isError = false) {

    if (!status) return;

    status.textContent = message;

    status.style.color = isError
      ? "#b91c1c"
      : "#047857";

    status.style.whiteSpace = "pre-wrap";

    status.style.overflowWrap = "anywhere";

  }


  /* =========================================
     6. VALIDATION DU TELEPHONE
  ========================================= */

  function isValidPhone(value) {

    const cleanPhone =
      value.replace(/[\s().-]/g, "");

    return /^\+?\d{7,15}$/.test(cleanPhone);

  }


  /* =========================================
     7. TRAITEMENT DU FORMULAIRE
  ========================================= */

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    showStatus("");


    /* VERIFICATION DES CHAMPS */

    if (!contactForm.checkValidity()) {

      contactForm.reportValidity();

      return;

    }


    /* VERIFICATION DU NUMERO DEVISWEB */

    if (!isWhatsAppNumberConfigured) {

      showStatus(
        "Le numéro WhatsApp de DevisWeb " +
        "n'est pas correctement configuré.",
        true
      );

      return;

    }


    /* =====================================
       8. RECUPERATION DES INFORMATIONS
    ===================================== */

    const formData = new FormData(contactForm);

    function getValue(name, fallback = "") {

      const value = formData.get(name);

      return typeof value === "string" &&
        value.trim()
        ? value.trim()
        : fallback;

    }

    const prenom = getValue("Prénom");

    const nom = getValue("Nom");

    const telephone = getValue("Téléphone");

    const metier = getValue("Métier");

    const projet = getValue("Projet");


    /* =====================================
       9. VALIDATION COMPLEMENTAIRE
    ===================================== */

    if (!prenom || !nom || !metier || !projet) {

      showStatus(
        "Veuillez compléter tous les champs obligatoires.",
        true
      );

      return;

    }

    if (!isValidPhone(telephone)) {

      showStatus(
        "Veuillez renseigner un numéro de téléphone valide.",
        true
      );

      const phoneInput =
        contactForm.querySelector('[name="Téléphone"]');

      if (phoneInput) {

        phoneInput.focus();

      }

      return;

    }


    /* =====================================
       10. CREATION DU MESSAGE WHATSAPP
    ===================================== */

    const message = `
Bonjour DevisWeb,

Je souhaite obtenir un devis pour la création de mon site internet.

👤 *MES COORDONNÉES*

Prénom : ${prenom}
Nom : ${nom}
Téléphone : ${telephone}

💼 *MON ACTIVITÉ*

Métier : ${metier}

📝 *DESCRIPTION DE MON PROJET*

${projet}

Merci de me contacter pour établir un devis personnalisé.

Demande effectuée depuis la page d'accueil DevisWeb.
    `.trim();


    /* =====================================
       11. CREATION DU LIEN WHATSAPP
    ===================================== */

    const whatsappUrl =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);


    /* =====================================
       12. OUVERTURE DE WHATSAPP
    ===================================== */

    showStatus(
      "Ouverture de WhatsApp... " +
      "Vous pourrez vérifier votre message " +
      "avant de cliquer sur Envoyer."
    );

    window.location.href = whatsappUrl;

  });


  /* =========================================
     13. ACTIVATION DU FORMULAIRE
  ========================================= */

  if (submitButton) {

    submitButton.disabled = false;

  }

});


/* =========================================
   DEVISWEB - ACTIVATION DE LA PWA
   ========================================= */

if ("serviceWorker" in navigator) {

  const mainScriptUrl = document.currentScript.src;

  const serviceWorkerUrl = new URL(
    "../service-worker.js",
    mainScriptUrl
  );

  window.addEventListener("load", function () {

    navigator.serviceWorker

      .register(serviceWorkerUrl.href)

      .then(function (registration) {

        console.log(
          "[DevisWeb] Service worker activé.",
          registration.scope
        );

      })

      .catch(function (error) {

        console.error(
          "[DevisWeb] Erreur du service worker :",
          error
        );

      });

  });

}

