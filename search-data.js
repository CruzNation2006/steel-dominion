const SITE_INDEX = [
    { title: "Homepage", url: "index.html", keywords: "home main landing start" },
    { title: "Discussion", url: "discussion.html", keywords: "comments forum community talk" },
    { title: "European Union (MU)", url: "euro.html", keywords: "meridian union subfaction tech drones" },
    { title: "NATO (MU)", url: "nato.html", keywords: "meridian union alliance tanks armor" },
    { title: "Indo-Pacific Union (MU)", url: "indopac.html", keywords: "meridian union naval water ships" },
    { title: "Russia (NSR)", url: "russ.html", keywords: "new soviet republic heavy artillery guards" },
    { title: "Republic of China (NSR)", url: "china.html", keywords: "new soviet republic mass production infantry" },
    { title: "North Korea (NSR)", url: "nkorea.html", keywords: "new soviet republic experimental stealth" },
    { title: "Updates & Patch Notes", url: "updates.html", keywords: "changes logs engineering gear wrench" }
];

function executeSearch() {
    const query = document.getElementById('site-search').value.toLowerCase();
    const dropdown = document.getElementById('search-results-dropdown');
    dropdown.innerHTML = "";

    if (query.length < 2) {
        dropdown.style.display = "none";
        return;
    }

    const results = SITE_INDEX.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.keywords.toLowerCase().includes(query)
    );

    if (results.length > 0) {
        dropdown.style.display = "block";
        results.forEach(res => {
            const div = document.createElement('div');
            div.style.padding = "10px";
            div.style.borderBottom = "1px solid #333";
            div.innerHTML = `<a href="${res.url}" style="color:var(--accent-cyan); text-decoration:none; font-size:0.9rem;">${res.title}</a>`;
            dropdown.appendChild(div);
        });
    } else {
        dropdown.style.display = "none";
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.id !== 'site-search') {
        document.getElementById('search-results-dropdown').style.display = "none";
    }
});