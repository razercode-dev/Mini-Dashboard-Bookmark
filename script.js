const nameInput = document.getElementById("name");
const urlInput = document.getElementById("url");
const addBtn = document.getElementById("addBtn");
const grid = document.getElementById("grid");
const search = document.getElementById("search");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

render();

addBtn.addEventListener("click", addBookmark);
search.addEventListener("input", render);

function addBookmark() {
    let name = nameInput.value.trim();
    let url = urlInput.value.trim();

    if (!name || !url) return alert("Fill all fields!");

    if (!url.startsWith("http")) {
        url = "https://" + url;
    }

    bookmarks.push({ name, url });

    save();
    render();

    nameInput.value = "";
    urlInput.value = "";
}

function render() {
    grid.innerHTML = "";

    const keyword = search.value.toLowerCase();

    bookmarks
        .filter(b => b.name.toLowerCase().includes(keyword))
        .forEach((bm, index) => {

            const card = document.createElement("div");
            card.className = "card";

            // favicon
            const favicon = `https://www.google.com/s2/favicons?domain=${bm.url}`;

            card.innerHTML = `
                <button class="delete">✖</button>
                <img src="${favicon}">
                <h3>${bm.name}</h3>
            `;

            // open website
            card.addEventListener("click", () => {
                window.open(bm.url, "_blank");
            });

            // delete
            card.querySelector(".delete").addEventListener("click", (e) => {
                e.stopPropagation();
                bookmarks.splice(index, 1);
                save();
                render();
            });

            grid.appendChild(card);
        });
}

function save() {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}