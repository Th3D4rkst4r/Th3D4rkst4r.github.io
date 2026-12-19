/* Loaded in <head> WITHOUT defer, so the theme is set before the first paint.
   Light is the default; the toggle choice is remembered. */
(function () {
    const KEY = "theme";
    const root = document.documentElement;

    function saved() {
        try {
            const value = localStorage.getItem(KEY);
            return value === "light" || value === "dark" ? value : null;
        } catch (e) {
            return null; // storage blocked
        }
    }

    function apply(theme) {
        root.dataset.theme = theme;
        document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
    }

    window.siteTheme = {
        current: () => root.dataset.theme,
        toggle() {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            try { localStorage.setItem(KEY, next); } catch (e) { /* not remembered */ }
            apply(next);
        },
    };

    apply(saved() || "light");
})();
