
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. REFERENCIAS AL DOM Y CLAVES DE ESTADO
    // ==========================================

    const STORAGE_KEYS = {
        initialMode: 'mathy_onboarding_initial_mode',
        onboardingCompleted: 'mathy_onboarding_completed',
        step3Completed: 'mathy_step_nivel_inicial_done'
    };

    const ROUTES = {
        quickTest: 'pruebaDiagnostica.html',
        startFromZero: 'pagina_principal.html'
    };

    const quickTestCard = document.querySelector('.initial-option.quick-test');
    const startZeroCard = document.querySelector('.initial-option.start-from-zero');

    const quickTestBtn = document.querySelector('.btn-quick-test');
    const startZeroBtn = document.querySelector('.btn-start-from-zero');

    const stepItems = document.querySelectorAll('.test-steps .test-step');
    const progressDots = document.querySelectorAll('.test-progress .progress-indicator');

    // Validación de elementos HTML necesarios
    if (!quickTestCard || !startZeroCard ||
        !quickTestBtn || !startZeroBtn) {

        console.error(
            'No se encontraron todos los elementos del nivel inicial.'
        );

        return;
    }

    // ==========================================
    // 2. FUNCIONES DE ALMACENAMIENTO
    // ==========================================

    function getStorageItem(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            console.error('Error al recuperar datos:', error);
            return null;
        }
    }

    function setStorageItem(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            console.error('Error al guardar datos:', error);
        }
    }

    let selectedMode = getStorageItem(STORAGE_KEYS.initialMode);

    // Validación de la opción almacenada
    if (selectedMode !== 'quick-test' &&
        selectedMode !== 'from-zero') {

        selectedMode = null;
    }

    let isNavigating = false;

    // ==========================================
    // 3. ACCESIBILIDAD Y ESTADO VISUAL
    // ==========================================

    function initAccessibilityAttributes() {

        [quickTestCard, startZeroCard].forEach((card) => {

            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-pressed', 'false');

        });

    }

    function highlightSelection(mode) {

        const isQuick = mode === 'quick-test';
        const isZero = mode === 'from-zero';

        quickTestCard.classList.toggle('selected', isQuick);
        startZeroCard.classList.toggle('selected', isZero);

        quickTestCard.setAttribute('aria-pressed', String(isQuick));
        startZeroCard.setAttribute('aria-pressed', String(isZero));

        quickTestBtn.classList.toggle('active', isQuick);
        startZeroBtn.classList.toggle('active', isZero);

    }

    function markStepThreeCompletedUI() {

        // Marca el paso 3 como completado visualmente

        const step3 = stepItems[2];

        if (step3) {

            step3.classList.remove('active');
            step3.classList.add('completed');

            step3.removeAttribute('aria-current');

            const badge = step3.querySelector('.step-number');

            if (badge) {

                badge.textContent = '✓';
                badge.setAttribute('aria-label', 'Paso completado');

            }
        }

        const dot3 = progressDots[2];

        if (dot3) {

            dot3.classList.remove('active');
            dot3.classList.add('completed');

        }

    }

    // ==========================================
    // 4. GUARDADO Y NAVEGACIÓN
    // ==========================================

    function saveInitialChoice(mode) {

        selectedMode = mode;

        setStorageItem(STORAGE_KEYS.initialMode, mode);
        setStorageItem(STORAGE_KEYS.step3Completed, 'true');
        setStorageItem(STORAGE_KEYS.onboardingCompleted, 'true');

    }

    function setLoadingState(mode) {

        isNavigating = true;

        quickTestBtn.disabled = true;
        startZeroBtn.disabled = true;

        if (mode === 'quick-test') {

            quickTestBtn.textContent = 'Preparando test...';

        } else if (mode === 'from-zero') {

            startZeroBtn.textContent = 'Cargando inicio...';

        }

    }

    function handleSelectMode(mode, shouldNavigate = false) {

        if (isNavigating || !mode) return;

        if (mode !== 'quick-test' && mode !== 'from-zero') return;

        saveInitialChoice(mode);

        highlightSelection(mode);

        if (shouldNavigate) {

            markStepThreeCompletedUI();

            setLoadingState(mode);

            const targetUrl = mode === 'quick-test'
                ? ROUTES.quickTest
                : ROUTES.startFromZero;

            window.setTimeout(() => {

                window.location.href = targetUrl;

            }, 180);

        }

    }

    // ==========================================
    // 5. EVENTOS DE INTERACCIÓN
    // ==========================================

    // Clic en tarjetas: solamente selecciona la opción

    quickTestCard.addEventListener('click', () => {

        handleSelectMode('quick-test', false);

    });

    startZeroCard.addEventListener('click', () => {

        handleSelectMode('from-zero', false);

    });

    // Teclado (Enter / Espacio) en las tarjetas
    // Mantiene el mismo comportamiento que el clic

    [
        { el: quickTestCard, mode: 'quick-test' },
        { el: startZeroCard, mode: 'from-zero' }

    ].forEach(({ el, mode }) => {

        el.addEventListener('keydown', (event) => {

            if (event.key === 'Enter' || event.key === ' ') {

                event.preventDefault();

                handleSelectMode(mode, false);

            }

        });

    });

    // Botones principales: guardan la decisión y navegan

    quickTestBtn.addEventListener('click', () => {

        handleSelectMode('quick-test', true);

    });

    startZeroBtn.addEventListener('click', () => {

        handleSelectMode('from-zero', true);

    });

    // ==========================================
    // 6. INICIALIZACIÓN
    // ==========================================

    initAccessibilityAttributes();

    // Recupera y muestra la selección anterior

    if (selectedMode) {

        highlightSelection(selectedMode);

    }

});
