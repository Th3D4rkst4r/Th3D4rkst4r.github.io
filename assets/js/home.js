// Shows the newest entries from writeuplist.html on the homepage, so there is
// no second list to maintain. If it fails, the "All writeups" link remains.
(async function () {
    const target = document.getElementById("recentWriteups");
    if (!target) return;
    try {
        const res = await fetch("/writeuplist.html");
        if (!res.ok) return;
        const page = new DOMParser().parseFromString(await res.text(), "text/html");
        const rows = [...page.querySelectorAll(".year-content .writeup-link")].slice(0, 5);
        target.append(...rows.map((row) => document.importNode(row, true)));
    } catch (e) {
        console.error("Could not load recent writeups", e);
    }
})();
