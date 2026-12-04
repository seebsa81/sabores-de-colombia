
// ==============================
// MENÚ DESPLEGABLE
// ==============================

const menu = document.querySelector(".menu-desplegable");
const submenu = document.querySelector(".submenu");
const enlaceMenu = menu ? menu.querySelector(":scope > a") : null;

if (menu && submenu && enlaceMenu) {

    // Mostrar al pasar el ratón
    menu.addEventListener("mouseover", function () {
        if (window.matchMedia("(hover: hover)").matches) {
            submenu.style.display = "block";
        }
    });

    // Ocultar al retirar el ratón
    menu.addEventListener("mouseout", function (evento) {
        if (
            window.matchMedia("(hover: hover)").matches &&
            !menu.contains(evento.relatedTarget)
        ) {
            submenu.style.display = "none";
        }
    });

    // Mostrar u ocultar mediante toque
    enlaceMenu.addEventListener("click", function (evento) {

        if (!window.matchMedia("(hover: hover)").matches) {
            evento.preventDefault();

            submenu.style.display =
                submenu.style.display === "block" ? "none" : "block";
        }

    });

}


// ==============================
// SLIDER DE IMÁGENES
// ==============================

// Seleccionar las imágenes y los controles
const imagenes = document.querySelectorAll(".slide");
const indicadores = document.querySelectorAll(".indicador");
const botonAnterior = document.querySelector(".slider-btn.anterior");
const botonSiguiente = document.querySelector(".slider-btn.siguiente");

// Comenzar desde la primera imagen
let indiceActual = 0;

// Función para mostrar una imagen
function mostrarImagen(indice) {

    imagenes.forEach(function (imagen) {
        imagen.classList.remove("activo");
    });

    indicadores.forEach(function (indicador) {
        indicador.classList.remove("activo");
    });

    imagenes[indice].classList.add("activo");
    indicadores[indice].classList.add("activo");

    indiceActual = indice;
}

// Avanzar a la siguiente imagen
function siguienteImagen() {
    let nuevoIndice = (indiceActual + 1) % imagenes.length;
    mostrarImagen(nuevoIndice);
}

// Retroceder a la imagen anterior
function anteriorImagen() {
    let nuevoIndice = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(nuevoIndice);
}

// Eventos de los botones
if (botonSiguiente && botonAnterior && imagenes.length > 0) {

    botonSiguiente.addEventListener("click", siguienteImagen);

    botonAnterior.addEventListener("click", anteriorImagen);

    // Cambio automático cada 4 segundos
    setInterval(siguienteImagen, 4000);

}

// Eventos de los indicadores
indicadores.forEach(function (indicador, indice) {

    indicador.addEventListener("click", function () {
        mostrarImagen(indice);
    });

});

// ==============================
// MENSAJES PERSONALIZADOS
// ==============================

// Obtener el espacio donde aparecerá el mensaje
const mensaje = document.querySelector("#mensaje-personalizado");

// Detectar el idioma de la página
const idioma = document.documentElement.lang;

// Obtener la hora actual
const hora = new Date().getHours();

// Crear el mensaje según la hora y el idioma
if (mensaje) {

    if (idioma === "es") {

        if (hora >= 5 && hora < 12) {
            mensaje.textContent = "¡Buenos días! Bienvenido a Sabores de Colombia.";
        } 
        else if (hora >= 12 && hora < 19) {
            mensaje.textContent = "¡Buenas tardes! Descubre nuestra gastronomía.";
        } 
        else {
            mensaje.textContent = "¡Buenas noches! Gracias por visitarnos.";
        }

    } 
    else if (idioma === "en") {

        if (hora >= 5 && hora < 12) {
            mensaje.textContent = "Good morning! Welcome to Colombian Flavors.";
        } 
        else if (hora >= 12 && hora < 19) {
            mensaje.textContent = "Good afternoon! Discover our gastronomy.";
        } 
        else {
            mensaje.textContent = "Good evening! Thanks for visiting us.";
        }

    }

}
