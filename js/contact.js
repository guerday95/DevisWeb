
/* =========================================
   DEVISWEB - FORMULAIRE CONTACT
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const contactForm =
    document.getElementById("projectContactForm");

  if (!contactForm) return;

  const status =
    contactForm.querySelector(".form-status");

  const submitButton =
    contactForm.querySelector('button[type="submit"]');


  /* =========================================
     1. NUMERO WHATSAPP PRINCIPAL
  ========================================= */

  const whatsappNumber =
    typeof WHATSAPP_NUMBER !== "undefined"
      ? String(WHATSAPP_NUMBER).trim()
      : "";

  const isNumberConfigured =
    whatsappNumber !== "33600000000" &&
    /^[1-9]\d{6,14}$/.test(whatsappNumber);


  /* =========================================
     2. PRESELECTION AUTOMATIQUE
  ========================================= */

  const params =
    new URLSearchParams(window.location.search);

  const modeleParam = params.get("modele");

  const offreParam = params.get("offre");

  const modeleSelect =
    document.getElementById("modele");

  const offreSelect =
    document.getElementById("offre");

  const metierSelect =
    document.getElementById("metier");


  function selectOption(select, value) {

    if (!select || !value) return false;

    const option = Array.from(select.options).find(
      function (item) {

        return item.value.toLowerCase() ===
          value.trim().toLowerCase();

      }
    );

    if (option) {

      select.value = option.value;

      return true;

    }

    return false;

  }

  selectOption(modeleSelect, modeleParam);

  selectOption(offreSelect, offreParam);


  /* =========================================
     3. ASSOCIATION MODELE ET METIER
  ========================================= */

  const metiersParModele = {

    VTC: "Chauffeur VTC",

    Barber: "Barbier / Coiffeur",

    Nettoyage: "Entreprise de nettoyage",

    Artisans: "Artisan du bâtiment"

  };

  let lastAutoMetier = "";


  function updateMetier() {

    if (!modeleSelect || !metierSelect) return;

    // Ne pas remplacer un métier choisi manuellement.

    if (
      metierSelect.value !== "" &&
      metierSelect.value !== lastAutoMetier
    ) {

      return;

    }

    const metier =
      metiersParModele[modeleSelect.value];

    if (metier) {

      if (selectOption(metierSelect, metier)) {

        lastAutoMetier = metier;

      }

    } else {

      metierSelect.value = "";

      lastAutoMetier = "";

    }

  }

  updateMetier();

  if (modeleSelect) {

    modeleSelect.addEventListener(
      "change",
      updateMetier
    );

  }

  if (metierSelect) {

    metierSelect.addEventListener(
      "change",
      function () {

        lastAutoMetier = "";

      }
    );

  }


  /* =========================================
     4. AFFICHAGE DES MESSAGES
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
     5. VALIDATION DU TELEPHONE
  ========================================= */

  function isValidPhone(value) {

    const cleanPhone = value.replace(
      /[\s().-]/g,
      ""
    );

    return /^\+?\d{7,15}$/.test(cleanPhone);

  }


  /* =========================================
     6. TRAITEMENT DU FORMULAIRE
  ========================================= */

  contactForm.addEventListener(
    "submit",
    function (event) {

      event.preventDefault();

      showStatus("");


      /* VERIFICATION DES CHAMPS */

      if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

      }


      /* VERIFICATION DU NUMERO DEVISWEB */

      if (!isNumberConfigured) {

        showStatus(
          "Le numéro WhatsApp de DevisWeb " +
          "n'est pas correctement configuré.",
          true
        );

        return;

      }


      /* =====================================
         7. RECUPERATION DES DONNEES
      ===================================== */

      const formData = new FormData(contactForm);

      function getValue(name, fallback = "Non renseigné") {

        const value = formData.get(name);

        return typeof value === "string" &&
          value.trim()
          ? value.trim()
          : fallback;

      }


      /* COORDONNEES */

      const prenom = getValue("prenom", "");

      const nom = getValue("nom", "");

      const entreprise = getValue("entreprise");

      const telephone = getValue("telephone", "");

      const email = getValue("email");


      /* ACTIVITE */

      const metier = getValue("metier");

      const ville = getValue("ville");


      /* PROJET */

      const modele = getValue("modele");

      const offre = getValue("offre");

      const budget = getValue(
        "budget",
        "À définir"
      );

      const delai = getValue(
        "delai",
        "À définir"
      );

      const projet = getValue("projet", "");


      /* =====================================
         8. VALIDATION COMPLEMENTAIRE
      ===================================== */

      if (!prenom || !nom || !projet) {

        showStatus(
          "Veuillez renseigner votre prénom, " +
          "votre nom et la description de votre projet.",
          true
        );

        return;

      }

      if (!isValidPhone(telephone)) {

        showStatus(
          "Veuillez renseigner un numéro " +
          "de téléphone valide.",
          true
        );

        const phoneInput =
          document.getElementById("telephone");

        if (phoneInput) {

          phoneInput.focus();

        }

        return;

      }

      if (!formData.has("consentement")) {

        showStatus(
          "Veuillez accepter l'utilisation de vos " +
          "informations pour traiter votre demande.",
          true
        );

        return;

      }


      /* =====================================
         9. SERVICES COMPLEMENTAIRES
      ===================================== */

      const options = formData.getAll("options");

      const optionsMessage =
        options.length > 0
          ? options.map(function (option) {

              return "• " + option;

            }).join("\n")
          : "Aucune option sélectionnée";


      /* =====================================
         10. GENERATION DU MESSAGE WHATSAPP
      ===================================== */

      const message = `
Bonjour DevisWeb,

Je souhaite obtenir un devis pour la création de mon site internet.

👤 *MES COORDONNÉES*

Prénom : ${prenom}
Nom : ${nom}
Entreprise : ${entreprise}
Téléphone : ${telephone}
E-mail : ${email}

💼 *MON ACTIVITÉ*

Métier : ${metier}
Ville / Zone : ${ville}

🌐 *MON FUTUR SITE INTERNET*

Modèle souhaité : ${modele}
Offre souhaitée : ${offre}
Budget : ${budget}
Délai souhaité : ${delai}

⚙️ *SERVICES COMPLÉMENTAIRES*

${optionsMessage}

📝 *DESCRIPTION DE MON PROJET*

${projet}

Merci de me contacter pour établir un devis personnalisé.
      `.trim();


      /* =====================================
         11. CREATION DU LIEN WHATSAPP
      ===================================== */

      const whatsappUrl =
        "https://wa.me/" +
        whatsappNumber +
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

    }
  );


  /* =========================================
     13. ACTIVATION DU FORMULAIRE
  ========================================= */

  if (submitButton) {

    submitButton.disabled = false;

  }

});
