/* ============================================================================
   Site header, injected on every page so there is one place to edit the nav.

   Absolute "/" links are used so this works at any depth, including
   /writeups/2026/<Name>/<file>.html on the th3d4rkst4r.github.io root domain.
   ============================================================================ */
(function () {
    const SITE_NAME  = "Darkstar";
    const GITHUB_URL = "https://github.com/Th3D4rkst4r";

    const LINKS = [
        { href: "/index.html",       label: "Home" },
        { href: "/writeuplist.html", label: "Writeups" },
        { href: "/tools.html",       label: "Tools" },
        { href: "/contact.html",     label: "Contact" },
    ];

    // Terminal mark (same shape as favicon.svg)
    const MARK_SVG = `
        <svg viewBox="4.5 5.25 15 13.5" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 6L5.25 5.25H18.75L19.5 6V18L18.75 18.75H5.25L4.5 18V6ZM6 6.75V17.25H18V6.75H6ZM10.1894 12L7.71973 9.5303L8.78039 8.46964L12.3107 12L8.78039 15.5303L7.71973 14.4696L10.1894 12ZM12 15.75H15.75V14.25H12V15.75Z"/></svg>`;

    const GITHUB_SVG = `
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>`;

    const STROKE = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    const SUN_SVG    = `<svg class="icon-sun" ${STROKE}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
    const MOON_SVG   = `<svg class="icon-moon" ${STROKE}><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z"/></svg>`;
    const BURGER_SVG = `<svg ${STROKE}><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;

    function isCurrent(href) {
        const path = location.pathname;
        if (href === "/index.html") return path === "/" || path === href;
        if (href === "/writeuplist.html" && path.includes("/writeups/")) return true;
        return path === href;
    }

    function build() {
        if (document.querySelector(".site-header")) return;

        const links = LINKS.map((l) =>
            `<a href="${l.href}"${isCurrent(l.href) ? ' aria-current="page"' : ""}>${l.label}</a>`
        ).join("");

        const header = document.createElement("header");
        header.className = "site-header";
        header.innerHTML = `
            <div class="header-inner">
                <a class="brand" href="/index.html">${MARK_SVG}<span>${SITE_NAME}</span></a>
                <nav class="site-nav" id="site-nav" aria-label="Main">${links}</nav>
                <div class="header-actions">
                    <a class="icon-button" href="${GITHUB_URL}" aria-label="GitHub" rel="me noopener" target="_blank">${GITHUB_SVG}</a>
                    <button class="icon-button theme-toggle" type="button">${SUN_SVG}${MOON_SVG}</button>
                    <button class="icon-button menu-toggle" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false">${BURGER_SVG}</button>
                </div>
            </div>`;
        document.body.prepend(header);

        // Theme toggle
        const themeButton = header.querySelector(".theme-toggle");
        const labelTheme = () => {
            const label = `Switch to ${siteTheme.current() === "dark" ? "light" : "dark"} theme`;
            themeButton.setAttribute("aria-label", label);
            themeButton.title = label;
        };
        themeButton.addEventListener("click", () => siteTheme.toggle());
        document.addEventListener("themechange", labelTheme);
        labelTheme();

        // Mobile menu
        const menuButton = header.querySelector(".menu-toggle");
        const setMenu = (open) => {
            header.classList.toggle("is-open", open);
            menuButton.setAttribute("aria-expanded", String(open));
        };
        menuButton.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
        header.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && header.classList.contains("is-open")) {
                setMenu(false);
                menuButton.focus();
            }
        });
    }

    build(); // loaded with defer, so <body> is already parsed
})();
