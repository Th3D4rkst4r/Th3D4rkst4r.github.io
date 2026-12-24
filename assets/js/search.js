// Searches the rows on this page; metadata.json only adds the tags.
(function () {
    const input   = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");
    const archive = document.querySelector(".archive");

    const entries = [...document.querySelectorAll(".year-content .writeup-link")].map((row) => ({
        row,
        url: row.getAttribute("href"),
        text: row.textContent.toLowerCase(),
    }));

    // Number of writeups behind each year
    document.querySelectorAll(".year-block").forEach((block) => {
        block.querySelector(".count").textContent = block.querySelectorAll(".writeup-link").length;
    });

    function render() {
        const query = input.value.trim().toLowerCase();
        archive.hidden = query !== "";
        results.replaceChildren();
        if (!query) return;

        const matches = entries.filter((e) => e.text.includes(query));
        if (!matches.length) {
            const message = document.createElement("p");
            message.className = "empty-state";
            message.textContent = `No writeups match "${input.value.trim()}".`;
            results.append(message);
            return;
        }
        results.append(...matches.map((e) => e.row.cloneNode(true)));
    }

    input.addEventListener("input", render);

    fetch("/assets/metadata.json")
        .then((res) => res.json())
        .then((data) => {
            const tags = new Map(data.map((w) => [w.url, w.tags.join(" ").toLowerCase()]));
            entries.forEach((e) => { e.text += " " + (tags.get(e.url) || ""); });
            render();
        })
        .catch((e) => console.error("Tags could not be loaded for search", e));
})();
