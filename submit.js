const form = document.getElementById("suggestion-form");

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