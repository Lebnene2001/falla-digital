console.log("Bienvenue sur Niger Tech !");
// =====================================
// FORMULAIRE DE CONTACT
// =====================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const sujet = document.getElementById("sujet").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!nom || !email || !sujet || !message) {

            formStatus.textContent = "Veuillez remplir tous les champs.";
            formStatus.style.color = "#DC2626";

            return;
        }

        formStatus.textContent =
            "Formulaire validé ! L'envoi réel sera configuré prochainement.";

        formStatus.style.color = "#15803D";

        contactForm.reset();

    });

}
// =====================================
// ANNÉE AUTOMATIQUE DU FOOTER
// =====================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}