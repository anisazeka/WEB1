/*Selecting HTML elements*/

const movieCards = document.querySelectorAll(".movie-card");
const filterButtons = document.querySelectorAll(".filter-btn");

const sortSelect = document.getElementById("sort");
const genreSelect = document.getElementById("genre");
const searchInput = document.querySelector(".search-box input");

const selectedTitle = document.getElementById("selected-title");
const selectedYear = document.getElementById("selected-year");
const selectedGenre = document.getElementById("selected-genre");
const selectedStatus = document.getElementById("selected-status");
const selectedRating = document.getElementById("selected-rating");

const personalNotes = document.getElementById("personal-notes");
const watchlistNotes = document.getElementById("watchlist-notes");

/*filtering movies*/

let activeFilter = "all";

function filterMovies() {
    const selectedGenreValue = genreSelect.value;
    const searchValue = searchInput.value.toLowerCase();

    movieCards.forEach(card => {
        const status = card.dataset.status;
        const genre = card.dataset.genre;
        const title = card.querySelector("h2").textContent.toLowerCase();

        const matchesStatus =
            activeFilter === "all" || status === activeFilter;

        const matchesGenre =
            selectedGenreValue === "" || genre === selectedGenreValue;

        const matchesSearch =
            title.includes(searchValue);

        card.style.display =
            matchesStatus && matchesGenre && matchesSearch
                ? "flex"
                : "none";
    });

    $(".no-results").toggle(
        $(".movie-card:visible").length === 0
    );
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterText = button.textContent.trim().toLowerCase();

        if (filterText === "watched") {
            activeFilter = "watched";
        } else if (filterText === "to-watch") {
            activeFilter = "to-watch";
        } else {
            activeFilter = "all";
        }

        filterMovies();
    });
});

/*search and genre filter*/

searchInput.addEventListener("input", filterMovies);
genreSelect.addEventListener("change", filterMovies);

/*sorting movies*/

sortSelect.addEventListener("change", () => {
    const movieGrid = document.querySelector(".movie-grid");
    const cardsArray = Array.from(movieCards);

    const sortValue = sortSelect.value;

    cardsArray.sort((a, b) => {
        if (sortValue === "title") {
            const titleA = a.querySelector("h2").textContent;
            const titleB = b.querySelector("h2").textContent;

            return titleA.localeCompare(titleB);
        }

        if (sortValue === "year") {
            return Number(b.dataset.year) - Number(a.dataset.year);
        }

        if (sortValue === "rating") {
            return Number(b.dataset.rating) - Number(a.dataset.rating);
        }

        return 0;
    });

    cardsArray.forEach(card => movieGrid.appendChild(card));
});

/*displaying movie details*/

function showMovieDetails(card) {
    const title = card.querySelector("h2").textContent;
    const year = card.dataset.year;
    const genre = card.dataset.genre;
    const status = card.dataset.status;
    const rating = Number(card.dataset.rating);

    selectedTitle.textContent = title;
    selectedYear.textContent = year;

    selectedGenre.textContent =
        genre.charAt(0).toUpperCase() + genre.slice(1);

    selectedStatus.textContent =
        status === "watched" ? "Watched" : "To-Watch";

    selectedRating.textContent =
        rating > 0 ? "★".repeat(rating) : "☆☆☆☆☆";

    personalNotes.value =
        localStorage.getItem("notes-" + title) || "";
}

/*content view details buttons*/

document.querySelectorAll(".details-btn").forEach(button => {

    button.addEventListener("click", () => {
        const card = button.closest(".movie-card");
        showMovieDetails(card);
    });
});

/*saving personal and watchlist notes*/

personalNotes.addEventListener("input", () => {

    const title = selectedTitle.textContent;

    localStorage.setItem(
        "notes-" + title,
        personalNotes.value
    );
});

watchlistNotes.value =
    localStorage.getItem("watchlist-notes") || "";

watchlistNotes.addEventListener("input", () => {
    localStorage.setItem(
        "watchlist-notes",
        watchlistNotes.value
    );
});

/*watchlist progress*/

function updateProgress() {

    const totalMovies = movieCards.length;

    const watchedMovies = Array.from(movieCards).filter(card =>
        card.dataset.status === "watched"
    ).length;

    const percentage = Math.round(
        (watchedMovies / totalMovies) * 100
    );

    document.querySelector(".progress-info span:last-child").textContent =
        `${watchedMovies} / ${totalMovies}`;

    document.querySelector(".progress-fill").style.width =
        percentage + "%";

    document.querySelector(".watchlist-progress p").textContent =
        percentage + "% completed";
}

/*initial setup*/

//show the first movie details when the page opens
if (movieCards.length > 0) {
    showMovieDetails(movieCards[0]);
}

//update progress when the page opens
updateProgress();