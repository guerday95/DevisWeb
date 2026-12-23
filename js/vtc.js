
/* =========================================
   DEVISWEB - MODELE VTC
========================================= */

// Numéro WhatsApp du chauffeur VTC.
// Format international sans + ni espaces.

const VTC_WHATSAPP_NUMBER = "33600000000";

// true = démonstration
// false = véritable site du chauffeur

const VTC_DEMO_MODE = true;

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("vtcForm");
  const whatsappButton = document.getElementById("vtcWhatsapp");
  const dateInput = document.getElementById("vtcDate");

  const isNumberConfigured =
    VTC_WHATSAPP_NUMBER !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(VTC_WHATSAPP_NUMBER);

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

    if (!VTC_DEMO_MODE && isNumberConfigured) {

      const message =
        "Bonjour, je souhaite obtenir des informations sur vos prestations VTC.";

      whatsappButton.href =
        "https://wa.me/" +
        VTC_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      whatsappButton.target = "_blank";
      whatsappButton.rel = "noopener noreferrer";

    } else {

      whatsappButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (VTC_DEMO_MODE) {

          alert(
            "Vous êtes sur un modèle de démonstration DevisWeb. " +
            "Sur votre futur site, ce bouton ouvrira votre propre WhatsApp."
          );

        } else {

          alert("Le numéro WhatsApp du chauffeur n'est pas configuré.");

        }

      });

    }

  }

  /* =========================================
     FORMULAIRE DE RESERVATION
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
    const depart = getValue("Départ");
    const destination = getValue("Destination");
    const date = getValue("Date");
    const passagers = getValue("Passagers");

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

Je souhaite effectuer une demande de réservation VTC.

👤 *MES COORDONNÉES*

Nom et prénom : ${nom}
Téléphone : ${telephone}

🚘 *MON TRAJET*

Départ : ${depart}
Destination : ${destination}
Date : ${dateFormatted}
Nombre de passagers : ${passagers}

📝 *INFORMATIONS COMPLÉMENTAIRES*

${informations}

Merci de me confirmer votre disponibilité et votre tarif.
    `.trim();

    /* =========================================
       MODE DEMONSTRATION
    ========================================= */

    if (VTC_DEMO_MODE) {

      showStatus(
        "✓ Démonstration réussie !\n\n" +
        "Voici le message qui serait préparé dans WhatsApp :\n\n" +
        message +
        "\n\nAucune demande réelle n'a été envoyée."
      );

      return;

    }

    /* =========================================
       VERIFICATION DU NUMERO
    ========================================= */

    if (!isNumberConfigured) {

      showStatus(
        "Le numéro WhatsApp du chauffeur n'est pas configuré.",
        true
      );

      return;

    }

    /* =========================================
       OUVERTURE DE WHATSAPP
    ========================================= */

    const whatsappUrl =
      "https://wa.me/" +
      VTC_WHATSAPP_NUMBER +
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
