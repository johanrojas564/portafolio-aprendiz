
// ============================================
// VERIFICACIÓN DE CORREO - JAD MATHY
// ============================================


// ============================================
// 1. SELECCIONAR ELEMENTOS DEL HTML
// ============================================

const verificationForm = document.getElementById("verificationForm");

const emailInput = document.getElementById("email");

const sendCodeButton = document.getElementById("sendCodeBtn");
const verifyCodeButton = document.getElementById("verifyCodeBtn");

const sendMessage = document.getElementById("emailStatus");
const verificationMessage = document.getElementById("verificationMessage");

const otpSection = document.getElementById("otpSection");

const verificationStatus = document.getElementById("verificationStatus");

const otpInputs = Array.from(
    document.querySelectorAll(".otp-input")
);


// ============================================
// 2. COMPROBAR ELEMENTOS DEL HTML
// ============================================

const elementosRequeridos = [
    verificationForm,
    emailInput,
    sendCodeButton,
    verifyCodeButton,
    sendMessage,
    verificationMessage,
    otpSection,
    verificationStatus
];

if (
    elementosRequeridos.some(elemento => !elemento) ||
    otpInputs.length !== 4
) {
    console.error(
        "Error: faltan elementos HTML o los identificadores no coinciden."
    );

    throw new Error("No se pudo inicializar el módulo de verificación.");
}


// ============================================
// 3. VARIABLES DE CONTROL
// ============================================

let codigoGenerado = "";
let correoVerificado = "";

let codigoEnviado = false;
let correoValidado = false;


// ============================================
// 4. MOSTRAR MENSAJES
// ============================================

function mostrarMensaje(elemento, mensaje, tipo) {

    elemento.textContent = mensaje;

    elemento.className = `status-message ${tipo}`;

    elemento.hidden = false;

}


// ============================================
// 5. LIMPIAR MENSAJES
// ============================================

function limpiarMensajes() {

    sendMessage.textContent = "";
    sendMessage.hidden = true;

    verificationMessage.textContent = "";
    verificationMessage.hidden = true;

}


// ============================================
// 6. VALIDAR CORREO
// ============================================

function validarCorreo() {

    const correo = emailInput.value.trim();

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (correo === "") {

        emailInput.setCustomValidity(
            "Debes ingresar tu correo electrónico."
        );

        emailInput.reportValidity();

        return false;

    }

    if (!expresionCorreo.test(correo)) {

        emailInput.setCustomValidity(
            "Ingresa un correo electrónico válido."
        );

        emailInput.reportValidity();

        return false;

    }

    emailInput.setCustomValidity("");

    return true;

}


// ============================================
// 7. GENERAR CÓDIGO OTP
// ============================================

function generarCodigo() {

    const numero = new Uint32Array(1);

    crypto.getRandomValues(numero);

    return String(numero[0] % 10000).padStart(4, "0");

}


// ============================================
// 8. LIMPIAR CASILLAS OTP
// ============================================

function limpiarCodigo() {

    otpInputs.forEach(input => {

        input.value = "";

    });

}


// ============================================
// 9. RESTABLECER VERIFICACIÓN
// ============================================

function restablecerVerificacion() {

    codigoGenerado = "";

    codigoEnviado = false;

    correoValidado = false;

    correoVerificado = "";

    otpSection.hidden = true;

    verifyCodeButton.hidden = true;

    verificationStatus.hidden = true;

    limpiarCodigo();

    limpiarMensajes();

}


// ============================================
// 10. EVITAR ENVÍO DEL FORMULARIO
// ============================================

verificationForm.addEventListener("submit", function(event) {

    event.preventDefault();

});


// ============================================
// 11. ENVIAR CÓDIGO
// ============================================

sendCodeButton.addEventListener("click", function() {

    limpiarMensajes();

    if (!validarCorreo()) {

        return;

    }

    const correoActual = emailInput.value.trim().toLowerCase();

    // Generar código de prueba
    codigoGenerado = generarCodigo();

    correoVerificado = correoActual;

    codigoEnviado = true;

    correoValidado = false;

    // Mostrar sección OTP
    otpSection.hidden = false;

    // Mostrar botón verificar
    verifyCodeButton.hidden = false;

    // Ocultar verificación anterior
    verificationStatus.hidden = true;

    // Limpiar campos
    limpiarCodigo();

    // Mostrar mensaje
    mostrarMensaje(
        sendMessage,
        "Se generó un código de prueba para tu verificación.",
        "status-success"
    );

    // Mostrar código en consola para pruebas
    console.log("Código OTP de prueba:", codigoGenerado);

    console.log("Correo asociado:", correoVerificado);

    // Enfocar primera casilla
    otpInputs[0].focus();

});


// ============================================
// 12. CONTROL DE LOS CUATRO DÍGITOS
// ============================================

otpInputs.forEach(function(input, index) {

    // Permitir únicamente números
    input.addEventListener("input", function() {

        input.value = input.value.replace(/\D/g, "").slice(0, 1);

        limpiarMensajes();

        correoValidado = false;

        verificationStatus.hidden = true;

        // Avanzar automáticamente
        if (input.value !== "" && index < 3) {

            otpInputs[index + 1].focus();

        }

    });


    // Retroceder con Backspace
    input.addEventListener("keydown", function(event) {

        if (
            event.key === "Backspace" &&
            input.value === "" &&
            index > 0
        ) {

            otpInputs[index - 1].focus();

        }

        // Navegación con flechas
        if (event.key === "ArrowLeft" && index > 0) {

            otpInputs[index - 1].focus();

        }

        if (event.key === "ArrowRight" && index < 3) {

            otpInputs[index + 1].focus();

        }

    });


    // Permitir pegar código desde cualquiera de las casillas
    input.addEventListener("paste", function(event) {

        event.preventDefault();

        const textoPegado = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 4);

        if (!textoPegado) {

            return;

        }

        otpInputs.forEach(function(casilla, posicion) {

            casilla.value = textoPegado[posicion] || "";

        });

        limpiarMensajes();

        correoValidado = false;

        verificationStatus.hidden = true;

        // Enfocar siguiente casilla vacía
        const siguienteVacio = otpInputs.find(
            casilla => casilla.value === ""
        );

        if (siguienteVacio) {

            siguienteVacio.focus();

        } else {

            otpInputs[3].focus();

        }

    });

});


// ============================================
// 13. VERIFICAR CÓDIGO
// ============================================

verifyCodeButton.addEventListener("click", function() {

    limpiarMensajes();

    // Comprobar que exista un código enviado
    if (!codigoEnviado) {

        mostrarMensaje(
            verificationMessage,
            "Primero debes solicitar un código de seguridad.",
            "status-error"
        );

        return;

    }


    // Comprobar que el correo siga siendo el mismo
    const correoActual = emailInput.value.trim().toLowerCase();

    if (correoActual !== correoVerificado) {

        restablecerVerificacion();

        mostrarMensaje(
            verificationMessage,
            "El correo cambió. Debes solicitar un nuevo código.",
            "status-error"
        );

        return;

    }


    // Obtener los cuatro dígitos
    const codigoIngresado = otpInputs
        .map(input => input.value)
        .join("");


    // Comprobar que el código esté completo
    if (codigoIngresado.length !== 4) {

        mostrarMensaje(
            verificationMessage,
            "Debes ingresar los cuatro dígitos del código.",
            "status-error"
        );

        return;

    }


    // Comparar códigos
    if (codigoIngresado !== codigoGenerado) {

        correoValidado = false;

        verificationStatus.hidden = true;

        mostrarMensaje(
            verificationMessage,
            "El código ingresado es incorrecto. Inténtalo nuevamente.",
            "status-error"
        );

        return;

    }


    // ========================================
    // VERIFICACIÓN EXITOSA
    // ========================================

    correoValidado = true;

    // Evitar reutilizar el código
    codigoEnviado = false;

    codigoGenerado = "";

    // Mostrar éxito
    verificationStatus.hidden = false;

    mostrarMensaje(
        verificationMessage,
        "Tu correo electrónico fue verificado correctamente.",
        "status-success"
    );

    // Bloquear campos y botones
    emailInput.disabled = true;

    otpInputs.forEach(input => {

        input.disabled = true;

    });

    sendCodeButton.disabled = true;

    verifyCodeButton.disabled = true;

    console.log(
        "Correo verificado correctamente:",
        correoVerificado
    );

});


// ============================================
// 14. DETECTAR CAMBIOS EN EL CORREO
// ============================================

emailInput.addEventListener("input", function() {

    emailInput.setCustomValidity("");

    if (
        codigoEnviado &&
        emailInput.value.trim().toLowerCase() !== correoVerificado
    ) {

        restablecerVerificacion();

    } else {

        limpiarMensajes();

    }

});


// ============================================
// 15. INICIALIZACIÓN
// ============================================

otpSection.hidden = true;

verifyCodeButton.hidden = true;

verificationStatus.hidden = true;

sendMessage.hidden = true;

verificationMessage.hidden = true;

console.log(
    "JAD Mathy: módulo de verificación cargado correctamente."
);
