
// ==========================================
// CONFIGURACIÓN INICIAL DE JAD MATHY
// ==========================================


// 1. OBTENER LOS ELEMENTOS DEL HTML

const form = document.getElementById("configForm");

const btnNext = document.getElementById("btnNext");
const btnBack = document.getElementById("btnBack");

const formMessage = document.getElementById("formMessage");


// 2. CAMBIAR EL ESTILO DE LAS OPCIONES SELECCIONADAS

const optionLabels = document.querySelectorAll(".grade-option");

optionLabels.forEach(label => {

    const radio = label.querySelector(
        'input[type="radio"]'
    );

    radio.addEventListener("change", function () {

        // Buscar las opciones del mismo grupo
        const group = radio.name;

        const options = document.querySelectorAll(
            `input[name="${group}"]`
        );

        options.forEach(option => {

            option.closest(".grade-option")
                .classList.remove("selected");

        });

        // Marcar la opción seleccionada
        label.classList.add("selected");

        // Limpiar mensajes
        formMessage.textContent = "";

    });

});


// 3. BOTÓN SIGUIENTE

btnNext.addEventListener("click", function () {

    // Obtener el grado seleccionado
    const selectedGrade = form.querySelector(
        'input[name="study-grade"]:checked'
    );

    // Validar selección
    if (!selectedGrade) {

        formMessage.textContent =
            "Por favor, selecciona tu grado de estudio.";

        return;

    }

    // Guardar el grado temporalmente
    sessionStorage.setItem(
        "study-grade",
        selectedGrade.value
    );

    // Continuar a la siguiente página
    window.location.href = "test_tiempo.html";

});


// 4. BOTÓN ATRÁS

btnBack.addEventListener("click", function () {

    window.location.href = "login.html";

});


// 5. RECUPERAR UNA SELECCIÓN ANTERIOR (SI EXISTE)

const savedGrade = sessionStorage.getItem("study-grade");

if (savedGrade) {

    const savedRadio = form.querySelector(
        `input[name="study-grade"][value="${savedGrade}"]`
    );

    if (savedRadio) {

        savedRadio.checked = true;

        savedRadio.closest(".grade-option")
            .classList.add("selected");

        optionLabels.forEach(label => {

            if (label !== savedRadio.closest(".grade-option")) {
                label.classList.remove("selected");
            }

        });

    }

}
