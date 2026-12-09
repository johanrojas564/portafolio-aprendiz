
/* ==========================================
   JAD MATHY - JAVASCRIPT DEL PERFIL
========================================== */

// Esperar a que cargue el documento
document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. SELECCIONAR ELEMENTOS DEL HTML
    // ======================================

    const email = document.getElementById("email");
    const sendCodeButton = document.getElementById("send-code-button");
    const verifyButton = document.getElementById("verify-button");
    const verificationInput = document.getElementById("verification-code");
    const informationMessage = document.getElementById("information-message");
    const informationText = document.getElementById("information-text");
    const verificationMessage = document.getElementById("verification-message");
    const closeButton = document.getElementById("close-button");
    const securityCard = document.querySelector(".security-card");
    const addButton = document.getElementById("add-button");
    const profileButton = document.getElementById("profile-button");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("toggle-password");

    const menuButton = document.getElementById("menu-button");
    const menuToggle = document.getElementById("menu-toggle");
    const menuOverlay = document.querySelector(".menu-overlay");

    // ======================================
    // 2. VARIABLES DEL SISTEMA
    // ======================================

    let verificationCode = "";
    let codeSent = false;
    let verified = false;

    // ======================================
    // 3. MOSTRAR MENSAJES
    // ======================================

    function showInformation(message) {

        if (informationText) {
            informationText.textContent = message;
        }

        if (informationMessage) {
            informationMessage.hidden = false;
        }

    }

    function showVerificationMessage(message, success = false) {

        if (!verificationMessage) return;

        verificationMessage.textContent = message;

        verificationMessage.style.color = success
            ? "#16803c"
            : "#d93025";

    }

    // ======================================
    // 4. ENVIAR CÓDIGO DE VERIFICACIÓN
    // ======================================

    if (sendCodeButton) {

        sendCodeButton.addEventListener("click", () => {

            if (verified) {

                showInformation("Tu identidad ya fue verificada.");
                return;

            }

            // Generar código aleatorio de 6 dígitos
            const randomArray = new Uint32Array(1);

            crypto.getRandomValues(randomArray);

            verificationCode = (
                randomArray[0] % 900000 + 100000
            ).toString();

            codeSent = true;

            // Mostrar código en la consola
            console.log("--------------------------------");
            console.log("MATHY - CÓDIGO DE VERIFICACIÓN");
            console.log("Correo:", email.value);
            console.log("Código generado:", verificationCode);
            console.log("--------------------------------");

            // Activar campo de verificación
            verificationInput.disabled = false;
            verifyButton.disabled = false;

            verificationInput.value = "";
            verificationInput.focus();

            showInformation(
                "Código de demostración generado. Revisa la consola del navegador (F12)."
            );

            showVerificationMessage("");

        });

    }

    // ======================================
    // 5. VERIFICAR CÓDIGO
    // ======================================

    if (verifyButton) {

        verifyButton.addEventListener("click", () => {

            const enteredCode = verificationInput.value.trim();

            if (!codeSent) {

                showVerificationMessage(
                    "Primero debes solicitar un código."
                );

                return;

            }

            if (enteredCode === "") {

                showVerificationMessage(
                    "Debes ingresar el código de verificación."
                );

                verificationInput.focus();
                return;

            }

            // Comparar códigos
            if (enteredCode === verificationCode) {

                verified = true;

                showVerificationMessage(
                    "¡Identidad verificada correctamente!",
                    true
                );

                showInformation(
                    "Tu cuenta ha sido verificada. Ya puedes editar tus datos."
                );

                // Habilitar edición de los datos
                email.readOnly = false;
                passwordInput.readOnly = false;

                email.style.backgroundColor = "#ffffff";
                passwordInput.style.backgroundColor = "#ffffff";

                verificationInput.disabled = true;
                verifyButton.disabled = true;
                sendCodeButton.disabled = true;

                sendCodeButton.textContent = "Identidad verificada";

            } else {

                showVerificationMessage(
                    "Código incorrecto. Intenta nuevamente."
                );

                verificationInput.value = "";
                verificationInput.focus();

            }

        });

    }

    // ======================================
    // 6. PERMITIR ENTER PARA VERIFICAR
    // ======================================

    if (verificationInput) {

        verificationInput.addEventListener("keydown", (event) => {

            if (event.key === "Enter" && !verifyButton.disabled) {
                verifyButton.click();
            }

        });

    }

    // ======================================
    // 7. MOSTRAR Y OCULTAR CONTRASEÑA
    // ======================================

    if (togglePassword && passwordInput) {

        togglePassword.addEventListener("click", () => {

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            togglePassword.innerHTML = isPassword
                ? '<i class="fa-solid fa-eye-slash"></i>'
                : '<i class="fa-solid fa-eye"></i>';

            togglePassword.setAttribute(
                "aria-label",
                isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            );

        });

    }

    // ======================================
    // 8. CERRAR PANEL DE SEGURIDAD
    // ======================================

    if (closeButton && securityCard) {

        closeButton.addEventListener("click", () => {

            securityCard.hidden = true;

        });

    }

    // ======================================
    // 9. BOTÓN PARA AGREGAR AVATAR
    // ======================================

    if (addButton) {

        addButton.addEventListener("click", () => {

            alert(
                "Próximamente podrás personalizar tu avatar de Mathy."
            );

        });

    }

    // ======================================
    // 10. BOTÓN DE PERFIL
    // ======================================

    if (profileButton) {

        profileButton.addEventListener("click", () => {

            const studentName = document.getElementById("student-name");

            if (studentName) {
                alert(studentName.textContent);
            }

        });

    }

    // ======================================
    // 11. MENÚ DESPLEGABLE
    // ======================================

    if (menuButton && menuToggle) {

        menuButton.addEventListener("click", () => {

            menuToggle.checked = !menuToggle.checked;

        });

    }

    // Cerrar menú al pulsar fuera
    if (menuOverlay && menuToggle) {

        menuOverlay.addEventListener("click", () => {

            menuToggle.checked = false;

        });

    }

    // Cerrar menú al seleccionar una opción
    document.querySelectorAll(".nav-item").forEach((item) => {

        item.addEventListener("click", () => {

            if (menuToggle) {
                menuToggle.checked = false;
            }

        });

    });

    // ======================================
    // 12. RECUPERAR INFORMACIÓN DEL USUARIO
    // ======================================

    const savedName = localStorage.getItem("mathyUserName");
    const savedXP = localStorage.getItem("mathyXP");

    if (savedName) {

        const studentName = document.getElementById("student-name");
        const avatarName = document.getElementById("avatar-name");

        if (studentName) {
            studentName.textContent = "¡Hola, " + savedName + "!";
        }

        if (avatarName) {
            avatarName.textContent = savedName;
        }

    }

    if (savedXP) {

        const userXP = document.getElementById("user-xp");

        if (userXP) {
            userXP.textContent =
                Number(savedXP).toLocaleString("es-CO") + " XP";
        }

    }

});
