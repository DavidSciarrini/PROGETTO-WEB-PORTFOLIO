const menuButton = document.querySelector(".menu-toggle");
const navigationMenu = document.querySelector("#menu-principale");

function toggleMenu() {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Apri menu" : "Chiudi menu");
    navigationMenu.classList.toggle("is-open", !isOpen);
}

menuButton.addEventListener("click", toggleMenu);
navigationMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        if (menuButton.getAttribute("aria-expanded") === "true") {
            toggleMenu();
        }
    });
});

const projectCards = document.querySelectorAll("#project .project-card");
const filterButtons = document.querySelectorAll("#project [data-filter]");

function filterProjects(category) {
    projectCards.forEach((project) => {
        const categories = project.dataset.categories.split(" ");
        project.hidden = category !== "all" && !categories.includes(category);
    });

    filterButtons.forEach((button) => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.filter === category)
        );
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterProjects(button.dataset.filter);
    });
});

const lightbox = document.querySelector("#project-lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll("#project .lightbox-trigger").forEach((button) => {
    button.addEventListener("click", () => {
        const image = button.querySelector("img");
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

const contactForm = document.querySelector("#contact-form");
const contactFields = [...contactForm.querySelectorAll("[required]")];

function validateContactField(field) {
    const errorElement = document.getElementById(field.getAttribute("aria-describedby"));
    let message = "";

    if (field.value.trim() === "") {
        message = "Questo campo è obbligatorio.";
    } else if (field.type === "email" && !field.validity.valid) {
        message = "Inserisci un indirizzo email valido.";
    }

    errorElement.textContent = message;
    field.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

contactFields.forEach((field) => {
    field.addEventListener("input", () => validateContactField(field));
    field.addEventListener("blur", () => validateContactField(field));
});

contactForm.addEventListener("submit", (event) => {
    const invalidFields = contactFields.filter(
        (field) => !validateContactField(field)
    );

    if (invalidFields.length > 0) {
        event.preventDefault();
        invalidFields[0].focus();
    }
});