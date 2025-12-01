const ids = [
    "amby__1",
    "amby_world",
    "amby_team",
    "amby_fan_2025",
    "legend_amby",
    "amby_supporter"
];

function loadIDs() {
    let html = "";
    ids.forEach(id => {
        html += `
        <div class="card">
            <a href="https://instagram.com/${id}" target="_blank">@${id}</a>
        </div>`;
    });
    document.getElementById("id-list").innerHTML = html;
}

function filterIDs() {
    let search = document.getElementById("search").value.toLowerCase();
    let html = "";
    ids.filter(id => id.toLowerCase().includes(search))
       .forEach(id => {
            html += `
            <div class="card">
                <a href="https://instagram.com/${id}" target="_blank">@${id}</a>
            </div>`;
        });
    document.getElementById("id-list").innerHTML = html;
}

loadIDs();
