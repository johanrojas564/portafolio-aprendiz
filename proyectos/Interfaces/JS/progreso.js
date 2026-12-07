
/* =========================================================
   MATHY - NAVEGACIÓN Y FUNCIONALIDAD DE INTERFAZ
========================================================= */

(() => {
    "use strict";

    /* =========================================
       REFERENCIAS DEL DOM
    ========================================= */

    const dom = {
        // Menú lateral
        hamburgerBtn: document.getElementById("hamburger-button"),
        closeMenuBtn: document.getElementById("close-menu-button"),
        navMenu: document.getElementById("navigation-menu"),
        menuOverlay: document.getElementById("menu-overlay"),
        navLinks: document.querySelectorAll(".navigation-link"),

        // Menú de usuario
        userAvatarBtn: document.getElementById("user-avatar"),
        userDropdown: document.getElementById("user-dropdown"),
        logoutBtn: document.getElementById("logout-button")
    };


    /* =========================================
       ESTADO DE LOS MENÚS
    ========================================= */

    let drawerOpen = false;
    let userDropdownOpen = false;


    /* =========================================
       MENÚ LATERAL DE NAVEGACIÓN
    ========================================= */

    function setDrawerOpen(isOpen) {

        if (!dom.navMenu || !dom.hamburgerBtn) return;

        const wasOpen = drawerOpen;

        drawerOpen = isOpen;

        // Mostrar u ocultar menú
        dom.navMenu.classList.toggle("active", isOpen);

        dom.navMenu.setAttribute(
            "aria-hidden",
            String(!isOpen)
        );

        dom.navMenu.inert = !isOpen;

        // Actualizar botón hamburguesa
        dom.hamburgerBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        // Mostrar u ocultar fondo oscuro
        if (dom.menuOverlay) {

            dom.menuOverlay.classList.toggle(
                "active",
                isOpen
            );

            dom.menuOverlay.setAttribute(
                "aria-hidden",
                String(!isOpen)
            );
        }

        // Cerrar menú de usuario si abrimos navegación
        if (isOpen) {
            setUserDropdownOpen(false);

            dom.closeMenuBtn?.focus();
        }

        // Recuperar el foco al cerrar
        else if (wasOpen) {
            dom.hamburgerBtn.focus();
        }
    }


    /* =========================================
       MENÚ DESPLEGABLE DE USUARIO
    ========================================= */

    function setUserDropdownOpen(isOpen) {

        if (!dom.userDropdown || !dom.userAvatarBtn) return;

        userDropdownOpen = isOpen;

        dom.userDropdown.classList.toggle(
            "active",
            isOpen
        );

        dom.userDropdown.setAttribute(
            "aria-hidden",
            String(!isOpen)
        );

        dom.userDropdown.inert = !isOpen;

        dom.userAvatarBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    }


    /* =========================================
       EVENTOS DEL MENÚ LATERAL
    ========================================= */

    function bindNavigationEvents() {

        // Abrir menú
        dom.hamburgerBtn?.addEventListener("click", () => {

            setDrawerOpen(!drawerOpen);

        });


        // Cerrar menú mediante botón
        dom.closeMenuBtn?.addEventListener("click", () => {

            setDrawerOpen(false);

        });


        // Cerrar menú pulsando el fondo oscuro
        dom.menuOverlay?.addEventListener("click", () => {

            setDrawerOpen(false);

        });


        // Seleccionar opción de navegación
        dom.navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                // Actualizar opción activa
                dom.navLinks.forEach((item) => {

                    item.classList.remove("active");

                });

                link.classList.add("active");

                // Cerrar menú
                setDrawerOpen(false);

            });

        });

    }


    /* =========================================
       EVENTOS DEL MENÚ DE USUARIO
    ========================================= */

    function bindUserEvents() {

        // Abrir o cerrar desplegable
        dom.userAvatarBtn?.addEventListener("click", (event) => {

            event.stopPropagation();

            setUserDropdownOpen(!userDropdownOpen);

        });


        // Cerrar al pulsar fuera del menú
        document.addEventListener("click", (event) => {

            if (
                userDropdownOpen &&
                dom.userDropdown &&
                !dom.userDropdown.contains(event.target) &&
                !dom.userAvatarBtn?.contains(event.target)
            ) {

                setUserDropdownOpen(false);

            }

        });


        // Cerrar desplegable al seleccionar una opción
        dom.userDropdown?.querySelectorAll("a, button").forEach((item) => {

            item.addEventListener("click", () => {

                setUserDropdownOpen(false);

            });

        });


        // Botón de cierre de sesión
        dom.logoutBtn?.addEventListener("click", () => {

            setUserDropdownOpen(false);

            // Aquí se podrá conectar posteriormente
            // el sistema real de autenticación.

        });

    }


    /* =========================================
       EVENTOS GENERALES DEL DOCUMENTO
    ========================================= */

    function bindGlobalEvents() {

        document.addEventListener("keydown", (event) => {

            // Cerrar menús mediante Escape
            if (event.key === "Escape") {

                if (drawerOpen) {

                    setDrawerOpen(false);

                }

                if (userDropdownOpen) {

                    setUserDropdownOpen(false);

                }

            }

        });

    }


    /* =========================================
       INICIALIZACIÓN
    ========================================= */

    function init() {

        bindNavigationEvents();

        bindUserEvents();

        bindGlobalEvents();

        // Estado inicial de los menús
        setDrawerOpen(false);

        setUserDropdownOpen(false);

    }


    // Ejecutar cuando el DOM esté disponible
    init();

})();
