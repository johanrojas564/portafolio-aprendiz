
// ============================================
// INICIO DE SESIÓN - JAD MATHY
// ============================================

// Seleccionar los elementos del HTML
const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

// Seleccionar el icono para mostrar u ocultar contraseña
const passwordIcon = document.querySelector(".input-wrapper .input-icon");


// ============================================
// FUNCIÓN PARA MOSTRAR MENSAJES
// ============================================

function mostrarMensaje(mensaje, tipo) {

    loginMessage.textContent = mensaje;

    loginMessage.className = tipo;

}


// ============================================
// FUNCIÓN PARA LIMPIAR MENSAJES
// ============================================

function limpiarMensaje() {

    loginMessage.textContent = "";

    loginMessage.className = "";

}


// ============================================
// VALIDAR CORREO ELECTRÓNICO
// ============================================

function validarCorreo() {

    const correo = emailInput.value.trim();

    if (correo === "") {

        emailInput.setCustomValidity("Ingresa tu correo electrónico.");

        return false;

    }

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {

        emailInput.setCustomValidity("Ingresa un correo electrónico válido.");

        return false;

    }

    emailInput.setCustomValidity("");

    return true;

}


// ============================================
// VALIDAR CONTRASEÑA
// ============================================

function validarPassword() {

    const password = passwordInput.value;

    if (password.trim() === "") {

        passwordInput.setCustomValidity("Ingresa tu contraseña.");

        return false;

    }

    passwordInput.setCustomValidity("");

    return true;

}


// ============================================
// MOSTRAR Y OCULTAR CONTRASEÑA
// ============================================

function cambiarVisibilidadPassword() {

    const estaOculta = passwordInput.type === "password";

    passwordInput.type = estaOculta ? "text" : "password";

    passwordIcon.src = estaOculta
        ? "https://c.animaapp.com/QOnBXDNZ/img/eye-off.svg" // <-- cambia el ojo si se ve  
        : "https://c.animaapp.com/QOnBXDNZ/img/eye.svg";
    passwordIcon.setAttribute(
        "aria-label",
        estaOculta ? "Ocultar contraseña" : "Mostrar contraseña"
    );

    passwordIcon.alt = estaOculta
        ? "Ocultar contraseña"
        : "Mostrar contraseña";

}


// Detectar clic en el icono
passwordIcon.addEventListener("click", cambiarVisibilidadPassword);


// Permitir utilizar el icono con el teclado
passwordIcon.addEventListener("keydown", function(event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        cambiarVisibilidadPassword();

    }

});


// ============================================
// VALIDAR FORMULARIO AL INICIAR SESIÓN
// ============================================

loginForm.addEventListener("submit", function(event) {

    // Evitar el envío automático del formulario
    event.preventDefault();

    limpiarMensaje();

    // Ejecutar las validaciones
    const correoValido = validarCorreo();

    const passwordValida = validarPassword();


    // Comprobar si los campos son válidos
    if (!correoValido || !passwordValida) {

        mostrarMensaje(
            "Por favor, revisa los datos ingresados.",
            "error"
        );

        loginForm.reportValidity();

        return;

    }


    // Si todo está correcto

    mostrarMensaje(
        "¡Excelente! Tu información es válida. Redirigiendo a la prueba de registro...",
        "success"
    );

    console.log(
        "JAD Mathy: validación del registro completada."
    );

    setTimeout(() => {
        window.location.href = "pagina_principal.html"; // Cambia esta ruta por la de tu página
    }, 1000);

    console.log("Correo:", emailInput.value.trim());

    console.log("Validación del formulario completada.");

});


// ============================================
// LIMPIAR ERRORES AL ESCRIBIR
// ============================================

emailInput.addEventListener("input", function() {

    emailInput.setCustomValidity("");

    limpiarMensaje();

});


passwordInput.addEventListener("input", function() {

    passwordInput.setCustomValidity("");

    limpiarMensaje();

});


// ============================================
// BOTONES DE INICIO DE SESIÓN SOCIAL
// ============================================

document.getElementById("googleLogin").addEventListener("click", function() {

    mostrarMensaje(
        "El inicio de sesión con Google todavía no está configurado.",
        "error"
    );

});


document.getElementById("facebookLogin").addEventListener("click", function() {

    mostrarMensaje(
        "El inicio de sesión con Facebook todavía no está configurado.",
        "error"
    );

});


// ============================================
// MENSAJE DE INICIALIZACIÓN
// ============================================

console.log("JAD Mathy: formulario de inicio de sesión cargado.");
