console.log("Bienvenue sur Falla Digital !");

// =====================================
// FORMULAIRE DE CONTACT AVEC FORMSPREE
// =====================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // Vérifier les champs obligatoires
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!submitButton) {
            return;
        }

        const originalText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.innerHTML = "Envoi en cours...";

        formStatus.textContent = "";

        try {

            // Envoyer le formulaire à Formspree
            const response = await fetch(
                "https://formspree.io/f/mkjbenew",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {

                formStatus.textContent =
                    "Votre message a bien été envoyé. Merci de nous avoir contactés !";

                formStatus.style.color = "#15803D";

                contactForm.reset();

            } else {

                const result = await response.json();

                formStatus.textContent =
                    result.errors
                        ? result.errors.map(error => error.message).join(", ")
                        : "Une erreur est survenue. Veuillez réessayer.";

                formStatus.style.color = "#DC2626";

            }

        } catch (error) {

            console.error("Erreur Formspree :", error);

            formStatus.textContent =
                "Impossible de contacter le serveur. Vérifiez votre connexion Internet.";

            formStatus.style.color = "#DC2626";

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = originalText;

        }

    });

}


// =====================================
// ANNÉE AUTOMATIQUE DU FOOTER
// =====================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =====================================
// MENU MOBILE
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    // Ouvrir et fermer le menu
    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    // Fermer le menu après un clic sur un lien
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        });

    });

    // Fermer le menu avec la touche Échap
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        }

    });

}