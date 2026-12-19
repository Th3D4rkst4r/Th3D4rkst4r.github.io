// Year block expand / collapse (open by default)
document.querySelectorAll(".year-block").forEach((block) => {
    const header = block.querySelector(".year-header");
    const count  = block.querySelector(".count");
    if (!header) return;

    if (count) count.textContent = block.querySelectorAll(".writeup-link").length;

    header.tabIndex = 0;
    header.setAttribute("role", "button");
    header.setAttribute("aria-expanded", "true");

    const toggle = () => {
        const collapsed = block.classList.toggle("is-collapsed");
        header.setAttribute("aria-expanded", String(!collapsed));
    };
    header.addEventListener("click", toggle);
    header.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
        }
    });
});

// Category filter tabs
const tabs = document.querySelectorAll(".cat-tab");
const rows = document.querySelectorAll(".writeup-link");
const emptyCategory = document.getElementById("emptyCategory");

tabs.forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.classList.contains("active")));
    tab.addEventListener("click", () => {
        tabs.forEach((t) => {
            t.classList.toggle("active", t === tab);
            t.setAttribute("aria-pressed", String(t === tab));
        });

        let shown = 0;
        rows.forEach((row) => {
            const match = tab.dataset.cat === "all" || row.dataset.cat === tab.dataset.cat;
            row.classList.toggle("row-hidden", !match);
            if (match) shown++;
        });
        if (emptyCategory) emptyCategory.hidden = shown > 0;
    });
});
