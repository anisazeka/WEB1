const movies = [
      //COMEDY        
      { title: "Wild Horse Nine", year: 2026, genre: "Comedy", minutes: 110, mood: "happy", image: "https://www.pantheon-theatre.com/wp-content/uploads/2026/11/WildHorseNine_OfficialPoster.jpg" },
      { title: "Johnny English", year: 2003, genre: "Comedy", minutes: 88, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BMTU0MGM4ZjQtNmQ3MC00NDE4LWEwYTItYWZiYzAxMGQwMDkzXkEyXkFqcGc@._V1_.jpg" },
      { title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy", minutes: 99, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@._V1_.jpg" },
      { title: "The Nice Guys", year: 2016, genre: "Comedy", minutes: 116, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BODcyMDA5OGQtNTExYi00OGIwLWIyYWUtNWFlZDg0MTMyYmE2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Game Night", year: 2018, genre: "Comedy", minutes: 100, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BMjI3ODkzNDk5MF5BMl5BanBnXkFtZTgwNTEyNjY2NDM@._V1_.jpg" },

      // DRAMA
      { title: "The Father", year: 2020, genre: "Drama", minutes: 97, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BYzUxMDAyMDAtNzIyZi00OGQ1LTllMjEtYzRjOThkZTUxNTliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "The King's Speech", year: 2010, genre: "Drama", minutes: 118, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BMzU5MjEwMTg2Nl5BMl5BanBnXkFtZTcwNzM3MTYxNA@@._V1_FMjpg_UX1000_.jpg" },
      { title: "Whiplash", year: 2014, genre: "Drama", minutes: 106, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMDFjOWFkYzktYzhhMC00NmYyLTkwY2EtYjViMDhmNzg0OGFkXkEyXkFqcGc@._V1_.jpg" },
      { title: "Blonde", year: 2022, genre: "Drama", minutes: 166, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BMDllNjNhMWYtZTg0ZC00ZTE3LWI3MDgtMThiOTY0NTBmOGI4XkEyXkFqcGc@._V1_.jpg" },
      { title: "Good Will Hunting", year: 1997, genre: "Drama", minutes: 126, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BNDdjZGQ5YzEtNTc2My00Mjc0LWFlMTctYzkwMzZlNzdiZWYzXkEyXkFqcGc@._V1_.jpg" },

      // ANIMATION
      { title: "Peter Pan", year: 1953, genre: "Animation", minutes: 77, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BOGUwNjg5MWItNTc5OC00MTNkLWEwNzYtYzA1M2Y4MWU3NmQwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "The Book of Life", year: 2014, genre: "Animation", minutes: 95, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BNTM5MzE5MDA1Nl5BMl5BanBnXkFtZTgwOTA0MDA5MTE@._V1_.jpg" },
      { title: "Mufasa: The Lion King", year: 2024, genre: "Animation", minutes: 118, mood: "excited", image: "https://image.tmdb.org/t/p/original/jCs5jkhr69MCzTn9qO6cv1vjvO5.jpg" },
      { title: "The Little Prince", year: 2015, genre: "Animation", minutes: 108, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BNjg0OTM5OTQyNV5BMl5BanBnXkFtZTgwNDg5NDQ0NTE@._V1_.jpg" },
      { title: "Lady and the Tramp", year: 1955, genre: "Animation", minutes: 76, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BZWNkZmMyOTctOGY4Ny00ZDc0LTlhZDYtN2U4YzcwMjU2MWMyXkEyXkFqcGc@._V1_.jpg" },

      // ACTION
      { title: "The Odyssey", year: 2026, genre: "Action", minutes: 150, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BNTcyNmJlZmQtNDUwYy00NDBjLTg1NGQtYTY2Y2UxMWM3NmI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "The Matrix", year: 1999, genre: "Action", minutes: 136, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg" },
      { title: "Top Gun: Maverick", year: 2022, genre: "Action", minutes: 130, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@._V1_.jpg" },
      { title: "Lara Croft: Tomb Raider", year: 2001, genre: "Action", minutes: 100, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BNjcxYzIyZWItZWRiOS00ODliLWI3ZTEtZTA4NTg4OGQwZDY1XkEyXkFqcGc@._V1_.jpg" },
      { title: "The Equalizer", year: 2014, genre: "Action", minutes: 132, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMTQ2MzE2NTk0NF5BMl5BanBnXkFtZTgwOTM3NTk1MjE@._V1_.jpg" },

      // SCI-FI
      { title: "Divergent", year: 2014, genre: "Sci-Fi", minutes: 139, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMTYxMzYwODE4OV5BMl5BanBnXkFtZTgwNDE5MzE2MDE@._V1_.jpg" },
      { title: "Passengers", year: 2016, genre: "Sci-Fi", minutes: 116, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BYzRjNTFmMzQtM2JhZi00ZTI0LTlhMjMtNzQ4YWRhZGVmZWRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Jurassic World", year: 2015, genre: "Sci-Fi", minutes: 124, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BNzBhNzlkM2UtZTQyOC00NjUyLTkzMmMtNDQ1YTM5N2NmMGE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Finch", year: 2021, genre: "Sci-Fi", minutes: 115, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BYjhhMGVkN2MtNDA3OC00M2E5LTg3ODYtZGJiNmIwNmQwMWYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Project Hail Mary", year: 2026, genre: "Sci-Fi", minutes: 156, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

      // ROMANCE
      { title: "About Time", year: 2013, genre: "Romance", minutes: 123, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BMTA1ODUzMDA3NzFeQTJeQWpwZ15BbWU3MDgxMTYxNTk@._V1_.jpg" },
      { title: "Before Sunrise", year: 1995, genre: "Romance", minutes: 101, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BZDZhZmI1ZTUtYWI3NC00NTMwLTk3NWMtNDc0OGNjM2I0ZjlmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Notting Hill", year: 1999, genre: "Romance", minutes: 124, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BZjY3YWI5OTMtYTdlNy00ZTZiLWEwYjItN2M1MGVkMDM4ZDExXkEyXkFqcGc@._V1_.jpg" },
      { title: "How to Lose a Guy in 10 Days", year: 2003, genre: "Romance", minutes: 116, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BMjE4NTA1NzExN15BMl5BanBnXkFtZTYwNjc3MjM3._V1_FMjpg_UX1000_.jpg" },
      { title: "Love Actually", year: 2003, genre: "Romance", minutes: 135, mood: "happy", image: "https://m.media-amazon.com/images/M/MV5BYWRlZjcwYTgtYWJkOS00MGYwLTk3Y2ItNmU4NTg5Nzg2YTQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

      // HORROR
      { title: "The Conjuring", year: 2013, genre: "Horror", minutes: 112, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_.jpg" },
      { title: "Scream", year: 1996, genre: "Horror", minutes: 111, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMjA2NjU5MTg5OF5BMl5BanBnXkFtZTgwOTkyMzQxMDE@._V1_FMjpg_UX1000_.jpg" },
      { title: "Truth or Dare", year: 2018, genre: "Horror", minutes: 100, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMmFkMmJhNzItNzllOS00NjBmLTgyNTgtZjQxZDExZmMyZGU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Fantasy Island", year: 2020, genre: "Horror", minutes: 109, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMjhiNGM2NGQtNDlkNi00NTg4LWFlNTctMTE0ODNlOWY3NWI5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Under Paris", year: 2024, genre: "Horror", minutes: 104, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMDM5ODBiN2ItOTk4Yi00NzgyLWE2YTktYzhjYTc2ODE4ZTE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

      // THRILLER
      { title: "Inception", year: 2010, genre: "Thriller", minutes: 148, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg" },
      { title: "Carry On", year: 2024, genre: "Thriller", minutes: 119, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BNTNkMjQzNmQtNzE4ZC00NDlmLTkyYjAtZDZkYTQ5NjBmYThlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Page Eight", year: 2011, genre: "Thriller", minutes: 104, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BY2ZhYWY2OGEtYTA2NC00YzJkLTlhNDQtMGNlMjYzOGQwZTE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "Always and Forever", year: 2020, genre: "Thriller", minutes: 95, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BYThmZDVkYTItZTUyNy00YWJlLWI0MGItZjY5MmVlNGM1MmM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
      { title: "The Platform", year: 2019, genre: "Thriller", minutes: 94, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BYjUyZjNmYmMtNjA1My00ZWMyLTliZGQtODgzZjIxM2Y4NGI1XkEyXkFqcGc@._V1_.jpg" }
    ];

const catalog = (typeof movies !== "undefined" ? movies : [])
  .map(m => ({...m, type: m.genre === "Animation" ? "Cartoons" : "Movies"}));

const types = ["Movies", "Cartoons"];
const genres = ["Action", "Comedy", "Drama", "Romance", "Sci-Fi", "Thriller", "Animation", "Horror"];

const $ = id => document.getElementById(id);

function load(key){
    try{
        return JSON.parse(localStorage.getItem(key)) || [];
    }
    catch{
        return []; 
    }
}

if(!localStorage.getItem("watched")){
    if(!load("watchlist").length) localStorage.setItem("watchlist", '["The Odyssey","Mayday","Parasite"]');
    localStorage.setItem("watched", '["Parasite"]');
}
let chip = "All";
let selected = null;

function render(){
    const text = $("search").value.trim().toLowerCase();
    const sort = $("sort").value;
    const saved = load("watchlist");

    const list = catalog.filter(m =>
        (chip === "All" || m.type === chip || m.genre === chip) &&
        `${m.title} ${m.genre} ${m.type}`.toLowerCase().includes(text)
    );

    if(sort === "title") list.sort((a,b) => a.title.localeCompare(b.title));
    if(sort === "year") list.sort((a,b) => b.year - a.year);
    if(sort === "minutes") list.sort((a,b) => a.minutes - b.minutes);

    $("movie-row").innerHTML = list.map(m =>`
        <article class="card" data-title="${m.title}">
      <div class="poster">
        <span>${m.title}</span>
        <img src="${m.image}" alt="" onerror="this.remove()">
        ${m.badge ? `<b>${m.badge}</b>` : ""}
        <button type="button" class="add" aria-label="Add ${m.title} to watchlist">${saved.includes(m.title) ? "✓" : "+"}</button>
        ${m.match ? `<small>${m.match}% match</small>` : ""}
      </div>
      <button type="button" class="title">${m.title}</button>
      <p>${m.year} • ${m.genre}</p>
      <p class="stars">★★★★★</p>
    </article>`).join("");

    $("empty").hidden = list.length > 0;
}

function updateAside(){
    //const saved = load("watchlist");
    const saved = load("watchlist").filter(t => catalog.some(m => m.title === t));
    const watched = load("watched");
    const done = saved.filter(t => watched.includes(t)).length;
    const percent = saved.length ? Math.round(done / saved.length * 100) :0;
    
    $("count").textContent = `${done} / ${saved.length}`;
    $("fill").style.width = percent + "%";
    $("percent").textContent = percent + "% completed";

     if (!selected) return;
    $("details").textContent = `${selected.title} (${selected.year}) • ${selected.genre}${selected.match ? ` • ${selected.match}% match` : ""}`;
    $("watched-btn").hidden = false;
    $("watched-btn").textContent = watched.includes(selected.title) ? "✓ Watched" : "Mark as watched";
}

function setDone(title, done){
    ["watchlist", "watched"].forEach(key => {
        if(load(key).includes(title) !== done) toggle(key, title);
    });
}

function toggle(key ,title){
    const list = load(key);
    const next = list.includes(title) ? list.filter(t => t !==title) : [...list, title];
    localStorage.setItem(key, JSON.stringify(next));
}

$("movie-row").addEventListener("click", e => {
    const card = e.target.closest(".card");
    if(!card) return;
    const title = card.dataset.title;

    selected = catalog.find(m => m.title === title);
    $("personal-notes").disabled = false;
    $("personal-notes").value = localStorage.getItem("notes-" + title) || "";

    if(e.target.classList.contains("add")){
        setDone(title, !load("watchlist").includes(title));
        render();
}
    updateAside();
});

$("watched-btn").addEventListener("click", () => {
    setDone(selected.title, !load("watched").includes(selected.title));
    render();
    updateAside();
});


$("personal-notes").addEventListener("input", e =>
    localStorage.setItem("notes-" + selected.title, e.target.value));

$("watchlist-notes").value = localStorage.getItem("watchlist-notes") || "";
$("watchlist-notes").addEventListener("input", e =>
  localStorage.setItem("watchlist-notes", e.target.value));

$("chips").innerHTML = ["All", ...types, ...genres].map(name =>
  `<button type="button" class="${types.includes(name) ? "type" : ""}${name === chip ? " active" : ""}">${name}</button>`
).join("");

$("chips").addEventListener("click", e => {
    if(e.target.tagName !== "BUTTON") return;
    chip = e.target.textContent;
    [...$("chips").children].forEach(b => b.classList.toggle("active", b === e.target));
    render();
})

//genres.forEach(g => $("genre").add(new Option(g)));

$("search").addEventListener("input", render);
/*
$("top-search").addEventListener("input", e=>{
    $("search").value = e.target.value;
    render();
})*/

$("sort").addEventListener("change", render);
//$("genre").addEventListener("change", render);
$("next").addEventListener("click", () => {
    const row = $("movie-row");
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 5;
    if(atEnd) row.scrollTo({ left: 0, behavior: "smooth" });
    else row.scrollBy({ left: 600, behavior: "smooth" });
});

$("prev").addEventListener("click", () => {
    const row = $("movie-row");
    if(row.scrollLeft <= 5) row.scrollTo({ left: row.scrollWidth, behavior: "smooth" });
    else row.scrollBy({ left: -600, behavior: "smooth" });
});

render();
updateAside();

/*
function fit() { document.body.style.zoom = document.documentElement.clientWidth / 1932; }
addEventListener("resize", fit);
fit();
*/









