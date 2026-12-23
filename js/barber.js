
/* =========================================
   DEVISWEB - MODELE BARBER
========================================= */

// Numéro WhatsApp du barbier.
// Format international sans + ni espaces.

const BARBER_WHATSAPP_NUMBER = "33600000000";

// true = démonstration
// false = véritable site du barbier

const BARBER_DEMO_MODE = true;

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("barberForm");
  const whatsappButton = document.getElementById("barberWhatsapp");
  const dateInput = document.getElementById("barberDate");

  const isNumberConfigured =
    BARBER_WHATSAPP_NUMBER !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(BARBER_WHATSAPP_NUMBER);

  /* =========================================
     DATE MINIMALE
  ========================================= */

  if (dateInput) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    dateInput.min = `${year}-${month}-${day}`;

  }

  /* =========================================
     BOUTON WHATSAPP FLOTTANT
  ========================================= */

  if (whatsappButton) {

    if (!BARBER_DEMO_MODE && isNumberConfigured) {

      const message =
        "Bonjour, je souhaite obtenir des informations sur vos prestations et prendre rendez-vous.";

      whatsappButton.href =
        "https://wa.me/" +
        BARBER_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      whatsappButton.target = "_blank";
      whatsappButton.rel = "noopener noreferrer";

    } else {

      whatsappButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (BARBER_DEMO_MODE) {

          alert(
            "Vous êtes sur un modèle de démonstration DevisWeb. " +
            "Sur votre futur site, ce bouton ouvrira votre propre WhatsApp."
          );

        } else {

          alert("Le numéro WhatsApp du barbier n'est pas configuré.");

        }

      });

    }

  }

  /* =========================================
     FORMULAIRE DE RENDEZ-VOUS
  ========================================= */

  if (!form) return;

  const status = form.querySelector(".form-status");
  const submitButton = form.querySelector('button[type="submit"]');

  function showStatus(message, isError = false) {

    if (!status) return;

    status.textContent = message;
    status.style.color = isError ? "#b91c1c" : "#047857";
    status.style.whiteSpace = "pre-wrap";

  }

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

    const nom = getValue("Nom et prénom");
    const telephone = getValue("Téléphone");
    const prestation = getValue("Prestation");
    const date = getValue("Date souhaitée");
    const horaire = getValue("Horaire souhaité");

    const informations = getValue(
      "Informations complémentaires",
      "Aucune précision"
    );

    const dateParts = date.split("-");

    const dateFormatted = dateParts.length === 3
      ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`
      : date;

    /* =========================================
       MESSAGE WHATSAPP
    ========================================= */

    const message = `
Bonjour,

Je souhaite prendre rendez-vous dans votre salon.

👤 *MES COORDONNÉES*

Nom et prénom : ${nom}
Téléphone : ${telephone}

💈 *MON RENDEZ-VOUS*

Prestation : ${prestation}
Date souhaitée : ${dateFormatted}
Horaire souhaité : ${horaire}

📝 *INFORMATIONS COMPLÉMENTAIRES*

${informations}

Merci de me confirmer votre disponibilité.
    `.trim();

    /* =========================================
       MODE DEMONSTRATION
    ========================================= */

    if (BARBER_DEMO_MODE) {

      showStatus(
        "✓ Démonstration réussie !\n\n" +
        "Voici le message qui serait préparé dans WhatsApp :\n\n" +
        message +
        "\n\nAucun rendez-vous réel n'a été réservé."
      );

      return;

    }

    /* =========================================
       VERIFICATION DU NUMERO
    ========================================= */

    if (!isNumberConfigured) {

      showStatus(
        "Le numéro WhatsApp du barbier n'est pas configuré.",
        true
      );

      return;

    }

    /* =========================================
       OUVERTURE DE WHATSAPP
    ========================================= */

    const whatsappUrl =
      "https://wa.me/" +
      BARBER_WHATSAPP_NUMBER +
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

    submitButton.disabled = false;

  }

});
