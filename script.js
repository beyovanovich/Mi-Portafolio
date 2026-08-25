// MODO OSCURO / CLARO

const darkModeButton = document.getElementById("darkMode");

darkModeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        darkModeButton.textContent = "☀️";
    } else {
        darkModeButton.textContent = "🌙";
    }

});


// MOSTRAR CONTACTO

const contactButton = document.getElementById("contactButton");
const email = document.getElementById("email");

contactButton.addEventListener("click", () => {

    email.classList.toggle("hidden");

    if (email.classList.contains("hidden")) {
        contactButton.textContent = "Mostrar contacto";
    } else {
        contactButton.textContent = "Ocultar contacto";
    }

});


// MENSAJE EN CONSOLA

console.log("Portafolio cargado correctamente 🚀");