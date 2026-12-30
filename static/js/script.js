document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.getElementById("mainSiteNav");
    const navCollapse = document.getElementById("mainNavbar");

    // Add elevation shadow to sticky navbar on scroll
    if (navbar) {
        const toggleShadow = () => {
            if (window.scrollY > 12) {
                navbar.classList.add("navbar-scrolled");
            } else {
                navbar.classList.remove("navbar-scrolled");
            }
        };
        toggleShadow();
        window.addEventListener("scroll", toggleShadow, { passive: true });
    }

    // Auto-close mobile navbar when a link is clicked
    if (navCollapse) {
        const navLinks = navCollapse.querySelectorAll(".nav-link, .btn-nav");
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                if (window.innerWidth < 992 && navCollapse.classList.contains("show")) {
                    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }
});
