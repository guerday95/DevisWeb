
/* =========================================
   DEVISWEB - MODELE ARTISANPRO
========================================= */

// Numéro WhatsApp indépendant de DevisWeb.
// À personnaliser pour chaque futur client.
// Format international sans + ni espaces.

const ARTISANS_WHATSAPP_NUMBER = "33600000000";

// true = modèle de démonstration
// false = véritable site de l'artisan

const ARTISANS_DEMO_MODE = true;

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("artisansForm");

  const whatsappButton =
    document.getElementById("artisansWhatsapp");

  const prestationSelect =
    document.getElementById("prestation");


  /* =========================================
     1. VERIFICATION DU NUMERO WHATSAPP
  ========================================= */

  const isNumberConfigured =
    ARTISANS_WHATSAPP_NUMBER !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(ARTISANS_WHATSAPP_NUMBER);


  /* =========================================
     2. BOUTON WHATSAPP FLOTTANT
  ========================================= */

  if (whatsappButton) {

    if (!ARTISANS_DEMO_MODE && isNumberConfigured) {

      const welcomeMessage =
        "Bonjour, je souhaite obtenir des informations pour mes travaux.";

      whatsappButton.href =
        "https://wa.me/" +
        ARTISANS_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(welcomeMessage);

      whatsappButton.target = "_blank";

      whatsappButton.rel = "noopener noreferrer";

    } else {

      whatsappButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (ARTISANS_DEMO_MODE) {

          alert(
            "Vous êtes sur un modèle de démonstration DevisWeb. " +
            "Sur votre futur site, ce bouton ouvrira votre propre WhatsApp."
          );

        } else {

          alert(
            "Le numéro WhatsApp de l'artisan n'est pas configuré."
          );

        }

      });

    }

  }


  /* =========================================
     3. SELECTION AUTOMATIQUE DES PRESTATIONS
  ========================================= */

  const serviceCards = document.querySelectorAll(
    ".artisan-service-card"
  );

  serviceCards.forEach(function (card) {

    const title = card.querySelector("h3");

    const link = card.querySelector('a[href="#devis"]');

    if (!title || !link || !prestationSelect) return;

    link.addEventListener("click", function () {

      const serviceName = title.textContent.trim();

      const matchingOption = Array.from(
        prestationSelect.options
      ).find(function (option) {

        return option.value === serviceName;

      });

      if (matchingOption) {

        prestationSelect.value = matchingOption.value;

      }

    });

  });


  /* =========================================
     4. FORMULAIRE DE DEVIS
  ========================================= */

  if (!form) return;

  const status = form.querySelector(".form-status");

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );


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
     6. TRAITEMENT DU FORMULAIRE
  ========================================= */

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!form.checkValidity()) {

      form.reportValidity();

      return;

    }

    const formData = new FormData(form);

    function getValue(name, fallback = "Non renseigné") {

      const value = formData.get(name);

      return typeof value === "string" && value.trim()
        ? value.trim()
        : fallback;

    }


    /* =========================================
       7. RECUPERATION DES INFORMATIONS
    ========================================= */

    const nom = getValue("nom");

    const telephone = getValue("telephone");

    const prestation = getValue("prestation");

    const logement = getValue("logement");

    const ville = getValue("ville");

    const urgence = getValue("urgence");

    const budget = getValue("budget", "À définir");

    const description = getValue("message");


    /* =========================================
       8. CREATION DU MESSAGE WHATSAPP
    ========================================= */

    const whatsappMessage = `
Bonjour,

Je souhaite obtenir un devis pour mes travaux.

👤 *MES COORDONNÉES*

Nom et prénom : ${nom}
Téléphone : ${telephone}

🛠️ *MON PROJET DE TRAVAUX*

Type de travaux : ${prestation}
Type de bâtiment : ${logement}
Ville d'intervention : ${ville}
Délai souhaité : ${urgence}
Budget approximatif : ${budget}

📝 *DESCRIPTION DES TRAVAUX*

${description}

📷 Je pourrai vous transmettre des photos si nécessaire.

Merci de me contacter pour établir un devis personnalisé.
    `.trim();


    /* =========================================
       9. MODE DEMONSTRATION
    ========================================= */

    if (ARTISANS_DEMO_MODE) {

      showStatus(
        "✓ Démonstration réussie !\n\n" +
        "Voici le message qui serait préparé dans WhatsApp :\n\n" +
        whatsappMessage +
        "\n\nAucune demande réelle n'a été envoyée."
      );

      return;

    }


    /* =========================================
       10. VERIFICATION DU NUMERO
    ========================================= */

    if (!isNumberConfigured) {

      showStatus(
        "Le numéro WhatsApp de l'artisan n'est pas configuré.",
        true
      );

      return;

    }


    /* =========================================
       11. CREATION DU LIEN WHATSAPP
    ========================================= */

    const whatsappUrl =
      "https://wa.me/" +
      ARTISANS_WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(whatsappMessage);


    /* =========================================
       12. OUVERTURE DE WHATSAPP
    ========================================= */

    showStatus(
      "Ouverture de WhatsApp... " +
      "Vous pourrez vérifier votre message et ajouter des photos avant de l'envoyer."
    );

    window.location.href = whatsappUrl;

  });


  /* =========================================
     13. ACTIVATION DU FORMULAIRE
  ========================================= */

  if (submitButton) {

    submitButton.textContent = ARTISANS_DEMO_MODE
      ? "Tester ma demande de devis"
      : "Envoyer ma demande sur WhatsApp";

    submitButton.disabled = false;

  }

});
