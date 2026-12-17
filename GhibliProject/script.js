function filterFilms(genre) {
    let cards = document.querySelectorAll(".film-card");

    for (let i = 0; i < cards.length; i++) {
        if (genre === "all" || cards[i].dataset.genre === genre) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}
function randomFilm() {
    let films = [
        "My Neighbor Totoro",
        "Howl's Moving Castle",
        "Castle in the Sky",
        "Kiki's Delivery Service",
        "Princess Mononoke",
        "Ponyo"
    ];

    let randomIndex = Math.floor(Math.random() * films.length);

    document.getElementById("result").textContent = films[randomIndex];
}
