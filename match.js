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
    function durationCategory(minutes) {
      if (minutes < 100) return "short";
      if (minutes <= 140) return "medium";
      return "long";
    }

    function periodCategory(year) {
      if (year < 1990) return "classic";
      if (year <=2010) return "modern";
      return "new";
    }

    function calculateScore(movie, choices) {
      let score = 0;
      if (movie.mood === choices.mood) score++;
      if (movie.genre === choices.genre) score++;
      if (durationCategory(movie.minutes) === choices.duration) score++;
      if (periodCategory(movie.year) === choices.period) score++;
      return score;
    }


    const form = document.getElementById("quiz-form");
    const list = document.getElementById("movie-list");
    const message = document.getElementById("message");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const choices = {
          mood: document.getElementById("mood").value,
          genre: document.getElementById("genre").value,
          duration: document.getElementById("duration").value,
          period: document.getElementById("era").value,  
      };

      if (!choices.mood && !choices.genre && !choices.duration && !choices.period) {
          message.textContent = "Please choose at least one option.";
          list.innerHTML ="";
          return;
      }
      let results = movies
         .map(function (m) {
         return { ...m, score: calculateScore(m, choices) };
         })
         .filter(function (m) {
          return m.score >=2;
         })
         .sort(function (a,b) {
          return b.score - a.score;
         });

         if (results.length === 0){
          results = movies
            .map(function (m) {
              return { ...m, score: calculateScore(m, choices)};
            })
            .filter(function (m) {
              return m.score === 1;
            });
         }

         if (results.length === 0) {
          message.textContent = "No movies found. Try other choices.";
          list.innerHTML = "";
          return;
         }

         message.textContent = "We found " + results.length + " movies for you:";

         list.innerHTML = results.map(function (m) {
          const chosen = Object.values(choices).filter(Boolean).length;
          const percent = Math.round((m.score / chosen) * 100);
          return `
             <article class="card">
              <img src="${m.image}" alt="Poster of ${m.title}">
              <h3>${m.title}</h3>
              <p>${m.genre} · ${m.year} · ${m.minutes} min</p>
              <p class="score">Match: ${percent}%</p>
              <button class="btn add" data-title="${m.title}">+ Add to list</button>
              </article>
               `;     
         }).join("");
      
    });


   document.getElementById("reset-btn").addEventListener("click", function () {
    form.reset();
    list.innerHTML = "";
    message.textContent = "Complete the quiz to see the results.";
    });

    list.addEventListener("click", function (e) {
       if (!e.target.classList.contains("add")) return;
       
       const title = e.target.dataset.title;
       const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
       
  if (!watchlist.includes(title)) {
      watchlist.push(title);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
      }
      e.target.textContent = "✓ Added";
      e.target.disabled = true;
      });
