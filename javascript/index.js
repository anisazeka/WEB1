// List of movies (array of objects)
const movies = [
    // Comedy
    { title: "Wild Horse Nine", year: 2026, genre: "Comedy", poster: "https://www.pantheon-theatre.com/wp-content/uploads/2026/11/WildHorseNine_OfficialPoster.jpg" },
    { title: "Johnny English", year: 2003, genre: "Comedy", poster: "https://m.media-amazon.com/images/M/MV5BMTU0MGM4ZjQtNmQ3MC00NDE4LWEwYTItYWZiYzAxMGQwMDkzXkEyXkFqcGc@._V1_.jpg" },
    { title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy", poster: "https://m.media-amazon.com/images/M/MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@._V1_.jpg" },
    { title: "The Nice Guys", year: 2016, genre: "Comedy", poster: "https://m.media-amazon.com/images/M/MV5BODcyMDA5OGQtNTExYi00OGIwLWIyYWUtNWFlZDg0MTMyYmE2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Game Night", year: 2018, genre: "Comedy", poster: "https://m.media-amazon.com/images/M/MV5BMjI3ODkzNDk5MF5BMl5BanBnXkFtZTgwNTEyNjY2NDM@._V1_.jpg" },

    // Drama
    { title: "The Father", year: 2020, genre: "Drama", poster: "https://m.media-amazon.com/images/M/MV5BYzUxMDAyMDAtNzIyZi00OGQ1LTllMjEtYzRjOThkZTUxNTliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "The King's Speech", year: 2010, genre: "Drama", poster: "https://m.media-amazon.com/images/M/MV5BMzU5MjEwMTg2Nl5BMl5BanBnXkFtZTcwNzM3MTYxNA@@._V1_FMjpg_UX1000_.jpg" },
    { title: "Whiplash", year: 2014, genre: "Drama", poster: "https://m.media-amazon.com/images/M/MV5BMDFjOWFkYzktYzhhMC00NmYyLTkwY2EtYjViMDhmNzg0OGFkXkEyXkFqcGc@._V1_.jpg" },
    { title: "Blonde", year: 2022, genre: "Drama", poster: "https://m.media-amazon.com/images/M/MV5BMDllNjNhMWYtZTg0ZC00ZTE3LWI3MDgtMThiOTY0NTBmOGI4XkEyXkFqcGc@._V1_.jpg" },
    { title: "Good Will Hunting", year: 1997, genre: "Drama", poster: "https://m.media-amazon.com/images/M/MV5BNDdjZGQ5YzEtNTc2My00Mjc0LWFlMTctYzkwMzZlNzdiZWYzXkEyXkFqcGc@._V1_.jpg" },

    // Animation
    { title: "Peter Pan", year: 1953, genre: "Animation", poster: "https://m.media-amazon.com/images/M/MV5BOGUwNjg5MWItNTc5OC00MTNkLWEwNzYtYzA1M2Y4MWU3NmQwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "The Book of Life", year: 2014, genre: "Animation", poster: "https://m.media-amazon.com/images/M/MV5BNTM5MzE5MDA1Nl5BMl5BanBnXkFtZTgwOTA0MDA5MTE@._V1_.jpg" },
    { title: "Mufasa: The Lion King", year: 2024, genre: "Animation", poster: "https://image.tmdb.org/t/p/original/jCs5jkhr69MCzTn9qO6cv1vjvO5.jpg" },
    { title: "The Little Prince", year: 2015, genre: "Animation", poster: "https://m.media-amazon.com/images/M/MV5BNjg0OTM5OTQyNV5BMl5BanBnXkFtZTgwNDg5NDQ0NTE@._V1_.jpg" },
    { title: "Lady and the Tramp", year: 1955, genre: "Animation", poster: "https://m.media-amazon.com/images/M/MV5BZWNkZmMyOTctOGY4Ny00ZDc0LTlhZDYtN2U4YzcwMjU2MWMyXkEyXkFqcGc@._V1_.jpg" },

    // Action
    { title: "The Odyssey", year: 2026, genre: "Action", poster: "https://m.media-amazon.com/images/M/MV5BNTcyNmJlZmQtNDUwYy00NDBjLTg1NGQtYTY2Y2UxMWM3NmI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "The Matrix", year: 1999, genre: "Action", poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg" },
    { title: "Top Gun: Maverick", year: 2022, genre: "Action", poster: "https://m.media-amazon.com/images/M/MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@._V1_.jpg" },
    { title: "Lara Croft: Tomb Raider", year: 2001, genre: "Action", poster: "https://m.media-amazon.com/images/M/MV5BNjcxYzIyZWItZWRiOS00ODliLWI3ZTEtZTA4NTg4OGQwZDY1XkEyXkFqcGc@._V1_.jpg" },
    { title: "The Equalizer", year: 2014, genre: "Action", poster: "https://m.media-amazon.com/images/M/MV5BMTQ2MzE2NTk0NF5BMl5BanBnXkFtZTgwOTM3NTk1MjE@._V1_.jpg" },

    // Sci-Fi
    { title: "Divergent", year: 2014, genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/M/MV5BMTYxMzYwODE4OV5BMl5BanBnXkFtZTgwNDE5MzE2MDE@._V1_.jpg" },
    { title: "Passengers", year: 2016, genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/M/MV5BYzRjNTFmMzQtM2JhZi00ZTI0LTlhMjMtNzQ4YWRhZGVmZWRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Jurassic World", year: 2015, genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/M/MV5BNzBhNzlkM2UtZTQyOC00NjUyLTkzMmMtNDQ1YTM5N2NmMGE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Finch", year: 2021, genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/M/MV5BYjhhMGVkN2MtNDA3OC00M2E5LTg3ODYtZGJiNmIwNmQwMWYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Project Hail Mary", year: 2026, genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

    // Romance
    { title: "About Time", year: 2013, genre: "Romance", poster: "https://m.media-amazon.com/images/M/MV5BMTA1ODUzMDA3NzFeQTJeQWpwZ15BbWU3MDgxMTYxNTk@._V1_.jpg" },
    { title: "Before Sunrise", year: 1995, genre: "Romance", poster: "https://m.media-amazon.com/images/M/MV5BZDZhZmI1ZTUtYWI3NC00NTMwLTk3NWMtNDc0OGNjM2I0ZjlmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Notting Hill", year: 1999, genre: "Romance", poster: "https://m.media-amazon.com/images/M/MV5BZjY3YWI5OTMtYTdlNy00ZTZiLWEwYjItN2M1MGVkMDM4ZDExXkEyXkFqcGc@._V1_.jpg" },
    { title: "How to Lose a Guy in 10 Days", year: 2003, genre: "Romance", poster: "https://m.media-amazon.com/images/M/MV5BMjE4NTA1NzExN15BMl5BanBnXkFtZTYwNjc3MjM3._V1_FMjpg_UX1000_.jpg" },
    { title: "Love Actually", year: 2003, genre: "Romance", poster: "https://m.media-amazon.com/images/M/MV5BYWRlZjcwYTgtYWJkOS00MGYwLTk3Y2ItNmU4NTg5Nzg2YTQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

    // Horror
    { title: "The Conjuring", year: 2013, genre: "Horror", poster: "https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_.jpg" },
    { title: "Scream", year: 1996, genre: "Horror", poster: "https://m.media-amazon.com/images/M/MV5BMjA2NjU5MTg5OF5BMl5BanBnXkFtZTgwOTkyMzQxMDE@._V1_FMjpg_UX1000_.jpg" },
    { title: "Truth or Dare", year: 2018, genre: "Horror", poster: "https://m.media-amazon.com/images/M/MV5BMmFkMmJhNzItNzllOS00NjBmLTgyNTgtZjQxZDExZmMyZGU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Fantasy Island", year: 2020, genre: "Horror", poster: "https://m.media-amazon.com/images/M/MV5BMjhiNGM2NGQtNDlkNi00NTg4LWFlNTctMTE0ODNlOWY3NWI5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Under Paris", year: 2024, genre: "Horror", poster: "https://m.media-amazon.com/images/M/MV5BMDM5ODBiN2ItOTk4Yi00NzgyLWE2YTktYzhjYTc2ODE4ZTE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

    // Thriller
    { title: "Inception", year: 2010, genre: "Thriller", poster: "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg" },
    { title: "Carry On", year: 2024, genre: "Thriller", poster: "https://m.media-amazon.com/images/M/MV5BNTNkMjQzNmQtNzE4ZC00NDlmLTkyYjAtZDZkYTQ5NjBmYThlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Page Eight", year: 2011, genre: "Thriller", poster: "https://m.media-amazon.com/images/M/MV5BY2ZhYWY2OGEtYTA2NC00YzJkLTlhNDQtMGNlMjYzOGQwZTE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Always and Forever", year: 2020, genre: "Thriller", poster: "https://m.media-amazon.com/images/M/MV5BYThmZDVkYTItZTUyNy00YWJlLWI0MGItZjY5MmVlNGM1MmM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "The Platform", year: 2019, genre: "Thriller", poster: "https://m.media-amazon.com/images/M/MV5BYjUyZjNmYmMtNjA1My00ZWMyLTliZGQtODgzZjIxM2Y4NGI1XkEyXkFqcGc@._V1_.jpg" }
];

//today's date
const today= new Date();

const dateText = document.querySelector("#today-date");
dateText.textContent = today.toLocaleDateString("en-US", { 
     weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

//current year in the footer
const yearText = document.querySelector("#year");
yearText.textContent = today.getFullYear();

const startOfYear = new Date(today.getFullYear(), 0, 0);
const dayOfYear = Math.floor((today - startOfYear) / (1000 * 60 * 60 * 24));
const movie = movies[dayOfYear % movies.length];

const movieCard = document.querySelector("#movie-of-day");
setTimeout(() => {
    const yearsAgo = today.getFullYear() - movie.year;
    let movieYear = movie.year + " (" + yearsAgo + " years ago)";

if (yearsAgo === 0) {
    movieYear = movie.year + " (new this year)";
} else if (yearsAgo === 1) {
    movieYear = movie.year + " (1 year ago)";
}

     movieCard.innerHTML = `
        <img class="movie-poster" src="${movie.poster}" alt="${movie.title} poster" onerror="this.src='images/logo.png'">
        <div class="movie-info">
            <span class="movie-genre">${movie.genre}</span>
            <h3>${movie.title}</h3>
            <p class="movie-details">${movieYear}</p>
            <p>Today's pick from our ${movie.genre.toLowerCase()} collection.</p>
            <a class="button-link" href="catalog.html">See in catalog</a>
        </div>
    `;

    movieCard.classList.add("show");
}, 1000);