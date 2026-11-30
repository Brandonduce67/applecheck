function inicializarTienda() {
    // 1. CONFIGURACIÓN DEL CARRUSEL PRINCIPAL (HERO)
    const heroContainer = document.querySelector(".carousel-container");
    const heroSlides = document.querySelectorAll(".slide");
    let heroInterval;

    if (heroContainer && heroSlides.length > 0) {
        const moverHero = () => {
            const slideWidth = heroContainer.offsetWidth;
            if (!slideWidth) return;

            const current = Math.round(heroContainer.scrollLeft / slideWidth);
            const next = (current + 1) >= heroSlides.length ? 0 : current + 1;
            const targetLeft = next * slideWidth;

            const rect = heroContainer.getBoundingClientRect();
            const isOffScreen = rect.bottom < 0 || rect.top > window.innerHeight;

            if (isOffScreen || document.hidden) {
                heroContainer.style.scrollBehavior = "auto";
                heroContainer.scrollLeft = targetLeft;
                heroContainer.style.scrollBehavior = "smooth";
            } else {
                heroContainer.scrollTo({ left: targetLeft, behavior: "smooth" });
            }
        };

        const startHeroAutoPlay = () => {
            clearInterval(heroInterval);
            heroInterval = setInterval(moverHero, 5000);
        };

        const stopHeroAutoPlay = () => {
            clearInterval(heroInterval);
        };

        // Pausa el avance automático al pasar el mouse para no molestar al usuario
        heroContainer.addEventListener("mouseenter", stopHeroAutoPlay);
        heroContainer.addEventListener("mouseleave", startHeroAutoPlay);

        startHeroAutoPlay();
    }

    // 2. CONFIGURACIÓN DE LAS FLECHAS DEL CATÁLOGO
    const productGrids = document.querySelectorAll(".family-grid");
    productGrids.forEach((grid) => {
        grid.style.scrollBehavior = "smooth";
        grid.style.overflowX = "auto";
    });
}

// Función global para los botones "onclick" en las grillas
function scrollGrilla(btn, direction) {
    const wrapper = btn.closest(".carousel-wrapper");
    if (!wrapper) return;

    const grid = wrapper.querySelector(".family-grid");
    if (!grid) return;

    const card = grid.querySelector(".family-card");
    const computedStyle = window.getComputedStyle(grid);
    const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 20;
    const scrollAmount = card ? card.offsetWidth + gap : 350;

    grid.scrollBy({
        left: direction * scrollAmount,
        behavior: "smooth",
    });
}

// Iniciar todo cuando cargue el DOM
document.addEventListener("DOMContentLoaded", inicializarTienda);