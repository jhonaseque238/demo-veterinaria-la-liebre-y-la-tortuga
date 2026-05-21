// =============================================
//  componentes.js — Navbar y Footer compartidos
//  Veterinaria La Liebre y la Tortuga
// =============================================

function renderNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    placeholder.outerHTML = `
    <header class="fixed top-0 left-0 w-full z-50 bg-surface/90 glass-nav shadow-sm">
        <nav class="flex justify-between items-center w-full max-w-max-width mx-auto px-margin-mobile md:px-lg h-20">
            <div class="flex items-center gap-base">
                <img
                    alt="Logo Veterinaria La Liebre y la Tortuga"
                    class="h-12 w-auto"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuADvVvsk1bXW7zLhvPt3V8rRLUvH7YWlAR7SvQ6S25FkkcaGhB2i06GG5gUXmvBWf7q7OCNHkYr4hVCUdETX8Kp0ztW3i7cxAxYjc7TdK1YGPHrJiq1fEJEukpkF1QiXpaQegEl-0W4Px7Ow0RvbadGkuzh9T7yvnlrHb65bzyHP5bE52UtUWCsDbqfuSF4EpM4YyGLhPVYJs5Jl9Wdkh_FMb8eKlwFHjtYpncHXD2DpV40rirW4aoLYB5FroxbF_ofMFCNMvKlOqi-"
                />
                <span class="hidden md:block font-headline-md font-bold text-primary">La Liebre y la Tortuga</span>
            </div>
            <div class="hidden md:flex items-center gap-lg">
                <a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200" href="index.html#inicio">Inicio</a>
                <a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200" href="index.html#servicios">Servicios</a>
                <a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200" href="tienda.html">Tienda</a>
                <a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200" href="index.html#nosotros">Nosotros</a>
                <a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200" href="index.html#contacto">Contacto</a>
            </div>
            <button class="bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md active:scale-95 transition-all duration-150">
                Reservar Turno
            </button>
        </nav>
    </header>`;
}

function renderFooter() {
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;

    placeholder.outerHTML = `
    <footer class="bg-surface-container-low dark:bg-surface-container-lowest py-xl">
        <div class="max-w-max-width mx-auto px-margin-mobile md:px-lg grid grid-cols-1 md:grid-cols-4 gap-gutter">
            <div class="md:col-span-2 space-y-md">
                <div class="flex items-center gap-sm">
                    <img
                        alt="Logo"
                        class="h-10 w-auto"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuADvVvsk1bXW7zLhvPt3V8rRLUvH7YWlAR7SvQ6S25FkkcaGhB2i06GG5gUXmvBWf7q7OCNHkYr4hVCUdETX8Kp0ztW3i7cxAxYjc7TdK1YGPHrJiq1fEJEukpkF1QiXpaQegEl-0W4Px7Ow0RvbadGkuzh9T7yvnlrHb65bzyHP5bE52UtUWCsDbqfuSF4EpM4YyGLhPVYJs5Jl9Wdkh_FMb8eKlwFHjtYpncHXD2DpV40rirW4aoLYB5FroxbF_ofMFCNMvKlOqi-"
                    />
                    <span class="font-headline-md font-bold text-primary">Veterinaria La Liebre y la Tortuga</span>
                </div>
                <p class="text-body-md text-on-surface-variant max-w-sm">
                    © 2024 Veterinaria La Liebre y la Tortuga. Cuidado compasivo para cada paso y cada salto.
                </p>
            </div>
            <div>
                <h4 class="font-label-md text-label-md text-secondary mb-md">Enlaces Rápidos</h4>
                <ul class="space-y-sm font-label-md">
                    <li><a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">WhatsApp</a></li>
                    <li><a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Ubicación</a></li>
                    <li><a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Horarios</a></li>
                    <li><a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Privacidad</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-label-md text-label-md text-secondary mb-md">Redes Sociales</h4>
                <div class="flex gap-md">
                    <a class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                        <span class="material-symbols-outlined text-[20px]">public</span>
                    </a>
                    <a class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                        <span class="material-symbols-outlined text-[20px]">photo_camera</span>
                    </a>
                </div>
            </div>
        </div>
    </footer>`;
}

// Scroll effect sobre el header inyectado
function initScrollEffect() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (!header) return;
        if (window.scrollY > 20) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }
    });
}

// Punto de entrada
document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderFooter();
    initScrollEffect();
});
