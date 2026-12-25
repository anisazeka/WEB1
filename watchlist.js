
/* Selecting HTML elements */

let movieCards = document.querySelectorAll(".movie-card");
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

const movieGrid = document.querySelector(".movie-grid");

/* Reading movies from localStorage */

function getSavedMovies() {
    try {
        const savedMovies = JSON.parse(
            localStorage.getItem("watchlist")
        );

        return Array.isArray(savedMovies) ? savedMovies : [];
    } catch (error) {
        return [];
    }
}

/* Creating movie cards */

function addSavedMovies() {
    const savedMovies = getSavedMovies();

    savedMovies.forEach(movie => {
        // Support both movie objects and older title-only entries
        const movieData = typeof movie === "string"
            ? { title: movie }
            : movie;

        if (!movieData || !movieData.title) return;

        // Avoid duplicate movies already in the HTML
        const alreadyExists = Array.from(
            movieGrid.querySelectorAll(".movie-card")
        ).some(card =>
            card.querySelector("h2").textContent.trim().toLowerCase() ===
            movieData.title.trim().toLowerCase()
        );

        if (alreadyExists) return;

        const title = movieData.title;
        const year = movieData.year || "2026";
        const genre = (movieData.genre || "Other").toLowerCase();
        const image = movieData.image || movieData.poster || "";
        const description = movieData.description ||
            "A movie selected from CineMatch Quiz.";

        const card = document.createElement("article");
        card.className = "movie-card";

        card.dataset.status = "to-watch";
        card.dataset.genre = genre.replace(/\s+/g, "-");
        card.dataset.year = year;
        card.dataset.rating = "0";

        card.innerHTML = `
            ${image ? `<img src="${image}" alt="${title} Poster">` : ""}
            
            <div class="movie-info">
                <h2></h2>

                <p class="movie-year"></p>

                <p class="movie-description"></p>

                <div class="movie-footer">
                    <span class="movie-status to-watch">To-Watch</span>
                    <span class="movie-rating empty-stars">☆☆☆☆☆</span>
                </div>

                <button class="details-btn" type="button">
                    View Details
                </button>
            </div>
        `;

        card.querySelector("h2").textContent = title;
        card.querySelector(".movie-year").textContent =
            `${year} · ${movieData.genre || "Other"}`;
        card.querySelector(".movie-description").textContent =
            description;

        movieGrid.appendChild(card);
    });

    movieCards = document.querySelectorAll(".movie-card");
}

/* Filtering movies */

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
            selectedGenreValue === "" ||
            genre === selectedGenreValue;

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

/* Filter buttons */

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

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

/* Search and genre filter */

searchInput.addEventListener("input", filterMovies);
genreSelect.addEventListener("change", filterMovies);

/* Sorting movies */

sortSelect.addEventListener("change", () => {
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

/* Displaying movie details */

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

/* View Details buttons */

movieGrid.addEventListener("click", event => {
    const button = event.target.closest(".details-btn");

    if (!button) return;

    const card = button.closest(".movie-card");

    if (card) {
        showMovieDetails(card);
    }
});

/* Saving personal notes */

personalNotes.addEventListener("input", () => {
    const title = selectedTitle.textContent;

    if (!title) return;

    localStorage.setItem(
        "notes-" + title,
        personalNotes.value
    );
});

/* Saving general watchlist notes */

watchlistNotes.value =
    localStorage.getItem("watchlist-notes") || "";

watchlistNotes.addEventListener("input", () => {
    localStorage.setItem(
        "watchlist-notes",
        watchlistNotes.value
    );
});

/* Watchlist progress */

function updateProgress() {
    const totalMovies = movieCards.length;

    const watchedMovies = Array.from(movieCards).filter(card =>
        card.dataset.status === "watched"
    ).length;

    const percentage = totalMovies > 0
        ? Math.round((watchedMovies / totalMovies) * 100)
        : 0;

    document.querySelector(
        ".progress-info span:last-child"
    ).textContent = `${watchedMovies} / ${totalMovies}`;

    document.querySelector(".progress-fill").style.width =
        percentage + "%";

    document.querySelector(".watchlist-progress p").textContent =
        percentage + "% completed";
}

/* Initial setup */

// Add movies saved from React Quiz
addSavedMovies();

// Show the first movie when the page opens
if (movieCards.length > 0) {
    showMovieDetails(movieCards[0]);
}

// Update watchlist progress
updateProgress();
