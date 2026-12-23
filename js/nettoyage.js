
/* =========================================
   DEVISWEB - MODELE NETTOYAGE CLEANPRO
========================================= */

// Numéro WhatsApp de l'entreprise de nettoyage.
// Format international sans + ni espaces.

const NETTOYAGE_WHATSAPP_NUMBER = "33600000000";

// true = modèle de démonstration
// false = véritable site du client

const NETTOYAGE_DEMO_MODE = true;

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("nettoyageForm");

  const whatsappButton =
    document.getElementById("nettoyageWhatsapp");

  const dateInput = document.getElementById("date");

  const prestationSelect =
    document.getElementById("prestation");

  const isNumberConfigured =
    NETTOYAGE_WHATSAPP_NUMBER !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(NETTOYAGE_WHATSAPP_NUMBER);


  /* =========================================
     DATE MINIMALE
  ========================================= */

  if (dateInput) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    dateInput.min = `${year}-${month}-${day}`;

  }


  /* =========================================
     SELECTION AUTOMATIQUE DE LA PRESTATION
  ========================================= */

  const serviceCards = document.querySelectorAll(
    ".clean-service-card"
  );

  serviceCards.forEach(function (card) {

    const title = card.querySelector("h3");
    const link = card.querySelector('a[href="#devis"]');

    if (!title || !link || !prestationSelect) return;

    link.addEventListener("click", function () {

      const prestation = title.textContent.trim();

      const option = Array.from(
        prestationSelect.options
      ).find(function (item) {

        return item.value === prestation;

      });

      if (option) {

        prestationSelect.value = option.value;

      }

    });

  });


  /* =========================================
     BOUTON WHATSAPP FLOTTANT
  ========================================= */

  if (whatsappButton) {

    if (!NETTOYAGE_DEMO_MODE && isNumberConfigured) {

      const message =
        "Bonjour, je souhaite obtenir des informations sur vos prestations de nettoyage.";

      whatsappButton.href =
        "https://wa.me/" +
        NETTOYAGE_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      whatsappButton.target = "_blank";

      whatsappButton.rel = "noopener noreferrer";

    } else {

      whatsappButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (NETTOYAGE_DEMO_MODE) {

          alert(
            "Vous êtes sur un modèle de démonstration DevisWeb. " +
            "Sur votre futur site, ce bouton ouvrira votre propre WhatsApp."
          );

        } else {

          alert(
            "Le numéro WhatsApp de l'entreprise n'est pas configuré."
          );

        }

      });

    }

  }


  /* =========================================
     FORMULAIRE DE DEVIS
  ========================================= */

  if (!form) return;

  const status = form.querySelector(".form-status");

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );


  /* =========================================
     AFFICHAGE DES MESSAGES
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
     TRAITEMENT DU FORMULAIRE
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
       RECUPERATION DES INFORMATIONS
    ========================================= */

    const nom = getValue("nom");

    const telephone = getValue("telephone");

    const prestation = getValue("prestation");

    const surface = getValue("surface", "");

    const ville = getValue("ville");

    const frequence = getValue("frequence");

    const date = getValue("date", "");

    const informations = getValue(
      "message",
      "Aucune précision"
    );


    /* =========================================
       FORMATAGE DE LA SURFACE ET DE LA DATE
    ========================================= */

    const surfaceFormatted = surface
      ? surface + " m²"
      : "À définir";

    let dateFormatted = "À définir";

    if (date) {

      const dateParts = date.split("-");

      if (dateParts.length === 3) {

        dateFormatted =
          `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

      }

    }


    /* =========================================
       CREATION DU MESSAGE WHATSAPP
    ========================================= */

    const message = `
Bonjour,

Je souhaite obtenir un devis pour une prestation de nettoyage.

👤 *MES COORDONNÉES*

Nom et prénom : ${nom}
Téléphone : ${telephone}

🧹 *MA DEMANDE DE NETTOYAGE*

Prestation : ${prestation}
Surface : ${surfaceFormatted}
Ville d'intervention : ${ville}
Fréquence souhaitée : ${frequence}
Date souhaitée : ${dateFormatted}

📝 *INFORMATIONS COMPLÉMENTAIRES*

${informations}

Merci de me contacter pour établir un devis personnalisé.
    `.trim();


    /* =========================================
       MODE DEMONSTRATION
    ========================================= */

    if (NETTOYAGE_DEMO_MODE) {

      showStatus(
        "✓ Démonstration réussie !\n\n" +
        "Voici le message qui serait préparé dans WhatsApp :\n\n" +
        message +
        "\n\nAucune demande réelle n'a été envoyée."
      );

      return;

    }


    /* =========================================
       VERIFICATION DU NUMERO WHATSAPP
    ========================================= */

    if (!isNumberConfigured) {

      showStatus(
        "Le numéro WhatsApp de l'entreprise n'est pas configuré.",
        true
      );

      return;

    }


    /* =========================================
       OUVERTURE DE WHATSAPP
    ========================================= */

    const whatsappUrl =
      "https://wa.me/" +
      NETTOYAGE_WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    showStatus(
      "Ouverture de WhatsApp... Vérifiez votre message avant de l'envoyer."
    );

    window.location.href = whatsappUrl;

  });


  /* =========================================
     ACTIVATION DU FORMULAIRE
  ========================================= */

  if (submitButton) {

    submitButton.textContent = NETTOYAGE_DEMO_MODE
      ? "Tester ma demande de devis"
      : "Envoyer ma demande sur WhatsApp";

    submitButton.disabled = false;

  }

});
