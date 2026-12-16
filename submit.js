const form = document.getElementById("suggestion-form");
const formMessage = document.getElementById("form-message");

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

        image.onerror = function () {
            if (previewPoster.contains(image)) {
                previewPoster.textContent = "Invalid poster URL";
            }
        };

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

    if (year.value === "" || !Number.isInteger(Number(year.value)) ||
        year.value < 1900 || year.value > 2026) {
        return "Release year must be a whole number between 1900 and 2026.";
    }

    if (genre.value === "") {
        return "Please select a genre.";
    }

    if (rating.value === "" || !Number.isInteger(Number(rating.value)) ||
        rating.value < 1 || rating.value > 10) {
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

    formMessage.textContent = "All fields are valid!";
    formMessage.style.color = "#28583F";
});
form.addEventListener("reset", function () {
    setTimeout(function () {
        updatePreview();
        updatePoster();
        formMessage.textContent = "";
    }, 0);
});