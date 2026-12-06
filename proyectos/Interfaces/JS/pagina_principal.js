
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. RUTAS DE NAVEGACIÓN
    // ==========================================
    // REEMPLAZA ESTOS NOMBRES POR LAS RUTAS REALES
    // DE CADA PÁGINA CUANDO ESTÉN DESARROLLADAS.

    const ROUTES = {


        modulos: 'selectorMatematicas.html',

        //logros: 'REEMPLAZAR_RUTA_LOGROS.html', // Los logros aun no se han implementado

        perfil: 'perfil.html',

        configuracion: 'configuracion.html',

        historial: 'progreso.html',

        login: 'login.html',

        selectorMatematicas: 'selectorMatematicas.html'

    };


    // Relación entre los enlaces del HTML y sus destinos.

    const MENU_ROUTES = {
        
        '#materias': ROUTES.modulos,
        '#perfil': ROUTES.perfil,
        '#configuracion': ROUTES.configuracion,
        '#historial': ROUTES.historial
    };


    // ==========================================
    // 2. REFERENCIAS AL DOM
    // ==========================================

    // Menú lateral
    const hamburgerBtn = document.getElementById('hamburger-button');
    const closeMenuBtn = document.getElementById('close-menu-button');
    const navMenu = document.getElementById('navigation-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const navLinks = document.querySelectorAll('.navigation-link');

    // Menú de usuario
    const userAvatarBtn = document.getElementById('user-avatar');
    const userDropdown = document.getElementById('user-dropdown');
    const logoutBtn = document.getElementById('logout-button');

    // Elementos dinámicos
    const welcomeTitle = document.querySelector('.welcome-section h1');
    const dropdownUserName = document.querySelector('.user-dropdown-header strong');
    const subjectCards = document.querySelectorAll('.subject-card');
    const mascotMessage = document.querySelector('.mascot-message p');
    const mascotCard = document.querySelector('.mascot-card');


    // ==========================================
    // 3. GESTIÓN DE USUARIO
    // ==========================================

    const currentUser = localStorage.getItem('mathy_user') || 'Estudiante';

    function loadUserData() {

        if (welcomeTitle) {
            welcomeTitle.textContent = `¡Hola, ${currentUser}!`;
        }

        if (dropdownUserName) {
            dropdownUserName.textContent = `Hola, ${currentUser}`;
        }

        if (userAvatarBtn && userAvatarBtn.textContent.trim() === '') {
            userAvatarBtn.textContent = currentUser.charAt(0).toUpperCase();
        }

    }


    // ==========================================
    // 4. MENÚ LATERAL DE NAVEGACIÓN
    // ==========================================

    function openNavMenu() {

        if (!navMenu) return;

        closeUserDropdown();

        navMenu.classList.add('active');
        navMenu.removeAttribute('inert');

        menuOverlay?.classList.add('active');

        hamburgerBtn?.setAttribute('aria-expanded', 'true');
        navMenu.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

    }


    function closeNavMenu() {

        if (navMenu) {

            navMenu.classList.remove('active');
            navMenu.setAttribute('inert', '');
            navMenu.setAttribute('aria-hidden', 'true');

        }

        menuOverlay?.classList.remove('active');

        hamburgerBtn?.setAttribute('aria-expanded', 'false');

        document.body.style.overflow = '';

    }


    hamburgerBtn?.addEventListener('click', openNavMenu);

    closeMenuBtn?.addEventListener('click', closeNavMenu);

    menuOverlay?.addEventListener('click', closeNavMenu);


    // ==========================================
    // 5. NAVEGACIÓN ENTRE PÁGINAS
    // ==========================================

    navLinks.forEach(link => {

        link.addEventListener('click', (event) => {

            const destination = MENU_ROUTES[link.getAttribute('href')];

            navLinks.forEach(item => {
                item.classList.remove('active');
            });

            link.classList.add('active');

            closeNavMenu();

            // Si existe una ruta configurada, navegar a ella.
            if (destination) {

                event.preventDefault();

                window.location.href = destination;

            }

        });

    });


    // ==========================================
    // 6. MENÚ DESPLEGABLE DE USUARIO
    // ==========================================

    function toggleUserDropdown(event) {

        event.stopPropagation();

        if (!userAvatarBtn || !userDropdown) return;

        const isExpanded =
            userAvatarBtn.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {

            closeUserDropdown();

        } else {

            closeNavMenu();

            userDropdown.classList.add('active');

            userAvatarBtn.setAttribute('aria-expanded', 'true');

            userDropdown.setAttribute('aria-hidden', 'false');

        }

    }


    function closeUserDropdown() {

        if (userDropdown) {

            userDropdown.classList.remove('active');

            userDropdown.setAttribute('aria-hidden', 'true');

        }

        userAvatarBtn?.setAttribute('aria-expanded', 'false');

    }


    userAvatarBtn?.addEventListener('click', toggleUserDropdown);


    // Cerrar al hacer clic fuera del menú de usuario.

    document.addEventListener('click', (event) => {

        if (
            userDropdown &&
            !userDropdown.contains(event.target) &&
            !userAvatarBtn?.contains(event.target)
        ) {

            closeUserDropdown();

        }

    });


    // Cerrar los menús con Escape.

    document.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {

            closeNavMenu();
            closeUserDropdown();

        }

    });


    // ==========================================
    // 7. CERRAR SESIÓN
    // ==========================================

    logoutBtn?.addEventListener('click', () => {

        const confirmLogout = confirm(
            '¿Estás seguro de que deseas cerrar sesión en Mathy?'
        );

        if (confirmLogout) {

            localStorage.removeItem('mathy_user');
            localStorage.removeItem('mathy_token');

            sessionStorage.clear();

            window.location.href = ROUTES.login;

        }

    });


    // ==========================================
    // 8. INTERACCIÓN CON LA MASCOTA MATHY
    // ==========================================

    const mathyTips = [

        '¡Hola! Soy Mathy. Estoy aquí para ayudarte a aprender.',

        '¿Sabías que practicar 15 minutos al día mejora tu agilidad mental?',

        '¡Tú puedes! Elige una materia para ganar puntos en el ranking.',

        'Si te equivocas en un ejercicio, no pasa nada: es parte de aprender.'

    ];


    mascotCard?.addEventListener('click', () => {

        if (!mascotMessage) return;

        const randomTip =
            mathyTips[Math.floor(Math.random() * mathyTips.length)];

        mascotMessage.textContent = randomTip;

    });


    // ==========================================
    // 9. INTERACCIÓN CON LAS MATERIAS
    // ==========================================

    subjectCards.forEach(card => {

        const subjectName =
            card.querySelector('h3')?.textContent.trim();


        // Respuesta de Mathy al pasar el cursor.

        card.addEventListener('mouseenter', () => {

            if (mascotMessage && subjectName) {

                mascotMessage.textContent =
                    `¡Excelente elección! ¿Listo para practicar ${subjectName}?`;

            }

        });


        // Guardar materia y dirigir al selector.

        card.addEventListener('click', () => {

            if (!subjectName) return;

            localStorage.setItem('selected_subject', subjectName);

            const destination =
                `${ROUTES.selectorMatematicas}?materia=${encodeURIComponent(subjectName.toLowerCase())}`;

            window.location.href = destination;

        });

    });


    // ==========================================
    // 10. INICIALIZACIÓN
    // ==========================================

    loadUserData();

    // El menú comienza cerrado.
    closeNavMenu();

    closeUserDropdown();

});
