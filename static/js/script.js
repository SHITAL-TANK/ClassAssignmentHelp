
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const navigationLinks = document.querySelectorAll(
        ".navbar-nav .nav-link"
    );

    const navigationMenu = document.getElementById(
        "mainNavigation"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                navigationMenu &&
                navigationMenu.classList.contains("show")
            ) {
                const menu = bootstrap.Collapse.getOrCreateInstance(
                    navigationMenu
                );

                menu.hide();
            }

        });

    });

});
