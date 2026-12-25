const form = document.getElementById("suggestion-form");
const suggestionsList = document.getElementById("suggestions-list");
const formMessage = document.getElementById("form-message");
const savedMovies = JSON.parse(localStorage.getItem("cinematchMovies")) || [];
form.noValidate = true;

const title = document.getElementById("title");
const director = document.getElementById("director");
const year = document.getElementById("year");
const genre = document.getElementById("genre");
const rating = document.getElementById("rating");
const poster = document.getElementById("poster");
const review = document.getElementById("review");
const previewTitle = document.getElementById("preview-title");
const previewDirector = document.getElementById("preview-director");
const previewYear = document.getElementById("preview-year");
const previewGenre = document.getElementById("preview-genre");
const previewRating = document.getElementById("preview-rating");
const previewPoster = document.getElementById("preview-poster");
const previewReview = document.getElementById("preview-review");
function updatePreview() {
    previewTitle.textContent = title.value || "Movie Title";
    previewDirector.textContent = director.value || "Director";
    previewYear.textContent = year.value || "Release Year";
    previewGenre.textContent = genre.value || "Genre";
    previewRating.textContent = rating.value ? rating.value + "/10" : "Rating";
    previewReview.textContent = review.value || "Your review will appear here.";
}

form.addEventListener("input", updatePreview);
function updatePoster() {
    if (poster.value.trim() !== "") {
        const image = document.createElement("img");

        image.src = poster.value.trim();
        image.alt = "Movie Poster";



        previewPoster.textContent = "";
        previewPoster.appendChild(image);
    } else {
        previewPoster.textContent = "Movie Poster";
    }
}

poster.addEventListener("input", updatePoster);
function validateForm() {
    if (title.value.trim().length < 2) {
        return "Movie title must contain at least 2 characters.";
    }

    if (director.value.trim().length < 2) {
        return "Director's name must contain at least 2 characters.";
    }

    const currentYear = new Date().getFullYear();

    if (year.value === "" || year.value < 1900 ||
        year.value > currentYear || year.value % 1 !== 0) {
        return "Release year must be a whole number between 1900 and " + currentYear + ".";
    }

    if (genre.value === "") {
        return "Please select a genre.";
    }

    if (rating.value === "" || rating.value < 1 ||
        rating.value > 10 || rating.value % 1 !== 0) {
        return "Rating must be a whole number between 1 and 10.";
    }

    if (poster.value.trim() !== "" && !poster.validity.valid) {
        return "Please enter a valid poster URL.";
    }

    if (review.value.trim().length < 10) {
        return "Review must contain at least 10 characters.";
    }

    return "";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const error = validateForm();

    if (error !== "") {
        formMessage.textContent = error;
        formMessage.style.color = "#820F21";
        return;
    }

    const movie = {
        title: title.value.trim(),
        director: director.value.trim(),
        year: Number(year.value),
        genre: genre.value,
        rating: Number(rating.value),
        poster: poster.value.trim(),
        review: review.value.trim(),
        date: new Date().toLocaleDateString("en-GB"),
        upvotes: 0,
        downvotes: 0
    };

    savedMovies.push(movie);
    localStorage.setItem("cinematchMovies", JSON.stringify(savedMovies));

    displayMovie(movie);
    updateAverage();
    form.reset();

    formMessage.textContent = "Movie suggestion added successfully!";
    formMessage.style.color = "#28583F";
});

function displayMovie(movie) {
    const card = document.createElement("article");
    card.className = "movie-card";

    const image = document.createElement("img");
    image.src = movie.poster || "images/cinema.png";
    image.alt = movie.title + " movie poster";

    image.onerror = function () {
        image.onerror = null;
        image.src = "images/cinema.png";
    };


    const movieTitle = document.createElement("h3");
    movieTitle.textContent = movie.title;

    const movieDirector = document.createElement("p");
    movieDirector.textContent = "Director: " + movie.director;

    const movieYear = document.createElement("p");
    movieYear.textContent = "Release Year: " + movie.year;

    const movieGenre = document.createElement("p");
    movieGenre.textContent = "Genre: " + movie.genre;

    const movieRating = document.createElement("p");
    movieRating.textContent = "Rating: " + movie.rating + "/10";

    const movieReview = document.createElement("p");
    movieReview.textContent = movie.review;

    const upvoteButton = document.createElement("button");
    upvoteButton.type = "button";
    upvoteButton.className = "upvote-button";
    upvoteButton.textContent = "Upvote (" + movie.upvotes + ")";

    const downvoteButton = document.createElement("button");
    downvoteButton.type = "button";
    downvoteButton.className = "downvote-button";
    downvoteButton.textContent = "Downvote (" + movie.downvotes + ")";

    card.appendChild(image);
    card.appendChild(movieTitle);
    card.appendChild(movieDirector);
    card.appendChild(movieYear);
    card.appendChild(movieGenre);
    card.appendChild(movieRating);
    card.appendChild(movieReview);
    if (movie.date) {
        const movieDate = document.createElement("p");
        movieDate.textContent = "Added: " + movie.date;
        card.appendChild(movieDate);
    }
    card.appendChild(upvoteButton);
    card.appendChild(downvoteButton);

    suggestionsList.appendChild(card);
    enableVoting(card, movie);
}
form.addEventListener("reset", function () {
    formMessage.textContent = "";

    setTimeout(function () {
        updatePreview();
        updatePoster();
    }, 0);
});
function enableVoting(card, movie, voteKey) {
    const upvoteButton = card.querySelector(".upvote-button");
    const downvoteButton = card.querySelector(".downvote-button");

    function updateVotes() {
        upvoteButton.textContent = "Upvote (" + movie.upvotes + ")";
        downvoteButton.textContent = "Downvote (" + movie.downvotes + ")";
    }

    function saveVotes() {
        if (voteKey) {
            localStorage.setItem(voteKey, JSON.stringify(movie));
        } else {
            localStorage.setItem("cinematchMovies", JSON.stringify(savedMovies));
        }
    }

    updateVotes();

    upvoteButton.addEventListener("click", function () {
        movie.upvotes++;
        updateVotes();
        saveVotes();
    });

    downvoteButton.addEventListener("click", function () {
        movie.downvotes++;
        updateVotes();
        saveVotes();
    });
}

const existingMovies = suggestionsList.querySelectorAll(".movie-card");

existingMovies.forEach(function (card) {
    const movieName = card.querySelector("h3").textContent.trim();
    const voteKey = "votes_" + movieName;

    const movie = JSON.parse(localStorage.getItem(voteKey)) || {
        upvotes: 0,
        downvotes: 0
    };

    enableVoting(card, movie, voteKey);
});

savedMovies.forEach(function (movie) {
    displayMovie(movie);
});
const averageRating = document.getElementById("average-rating");

function updateAverage() {
    if (savedMovies.length === 0) {
        return;
    }

    const total = savedMovies.reduce(function (sum, movie) {
        return sum + movie.rating;
    }, 0);

    const average = total / savedMovies.length;
    averageRating.textContent = "Average rating of added movies: " + average.toFixed(1) + "/10";
}

updateAverage();