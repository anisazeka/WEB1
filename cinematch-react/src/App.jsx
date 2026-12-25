
import { useState } from 'react'
import './App.css'

const movies = [
  // COMEDY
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
  { title: "Finch", year: 2021, genre: "Sci-Fi", minutes: 115, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BYjhhMGVkN2MtNDA3OC00M2E5LTg3ODYtZGJiNmIwMWYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { title: "Project Hail Mary", year: 2026, genre: "Sci-Fi", minutes: 156, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3Ni00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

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
  { title: "Under Paris", year: 2024, genre: "Horror", minutes: 104, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BMDM5ODBiN2ItOTk4Yi00NzgyLTQ5NjItYzhjYTc2ODE4ZTE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },

  // THRILLER
  { title: "Inception", year: 2010, genre: "Thriller", minutes: 148, mood: "excited", image: "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg" },
  { title: "Carry On", year: 2024, genre: "Thriller", minutes: 119, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BNTNkMjQzNmQtNzE4ZC00NDlmLTkyYjAtZDZkYTQ5NjBmYThlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { title: "Page Eight", year: 2011, genre: "Thriller", minutes: 104, mood: "sad", image: "https://m.media-amazon.com/images/M/MV5BY2ZhYWY2OGEtYTA2NC00YzJkLTlhNDQtMGNlMjYzOGQwZTE3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { title: "Always and Forever", year: 2020, genre: "Thriller", minutes: 95, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BYThmZDVkYTItZTU0Ny00YWJlLWI0MGItZjY5MmVlNGM1MmM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { title: "The Platform", year: 2019, genre: "Thriller", minutes: 94, mood: "scared", image: "https://m.media-amazon.com/images/M/MV5BYjUyZjNmYmMtNjA1My00ZWMyLTliZGQtODgzZjIxM2Y4NGI1XkEyXkFqcGc@._V1_.jpg" }
]

function durationCategory(minutes) {
  if (minutes < 100) return 'short'
  if (minutes <= 140) return 'medium'
  return 'long'
}

function periodCategory(year) {
  if (year < 1990) return 'classic'
  if (year <= 2010) return 'modern'
  return 'new'
}

function calculateScore(movie, choices) {
  let score = 0

  if (choices.mood && movie.mood === choices.mood) score++
  if (choices.genre && movie.genre === choices.genre) score++
  if (choices.duration && durationCategory(movie.minutes) === choices.duration) score++
  if (choices.period && periodCategory(movie.year) === choices.period) score++

  return score
}

function App() {
  const [choices, setChoices] = useState({
    mood: '',
    genre: '',
    duration: '',
    period: ''
  })

  const [results, setResults] = useState([])
  const [message, setMessage] = useState(
    'Complete the quiz to see the results.'
  )

  const [addedMovies, setAddedMovies] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("watchlist")) || []

      return saved.map(movie =>
        typeof movie === "string" ? movie : movie.title
      )
    } catch {
      return []
    }
  })

  const selectedCount = Object.values(choices).filter(Boolean).length

  function handleChange(event) {
    const { name, value } = event.target

    setChoices(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (selectedCount === 0) {
      setMessage('Please choose at least one option.')
      setResults([])
      return
    }

    let matchedMovies = movies
      .map(movie => ({
        ...movie,
        score: calculateScore(movie, choices)
      }))
      .filter(movie => movie.score >= 2)
      .sort((a, b) => b.score - a.score)

    if (matchedMovies.length === 0) {
      matchedMovies = movies
        .map(movie => ({
          ...movie,
          score: calculateScore(movie, choices)
        }))
        .filter(movie => movie.score === 1)
        .sort((a, b) => b.score - a.score)
    }

    if (matchedMovies.length === 0) {
      setMessage('No movies found. Try other choices.')
      setResults([])
      return
    }

    setResults(matchedMovies)
    setMessage(`We found ${matchedMovies.length} movies for you:`)
  }

  function handleReset() {
    setChoices({
      mood: '',
      genre: '',
      duration: '',
      period: ''
    })

    setResults([])
    setMessage('Complete the quiz to see the results.')
  }

  function addToWatchlist(title) {
    const selectedMovie = movies.find(
      movie => movie.title === title
    )

    if (!selectedMovie) return

    let savedMovies = []

    try {
      savedMovies = JSON.parse(
        localStorage.getItem("watchlist")
      ) || []
    } catch {
      savedMovies = []
    }

    const alreadyAdded = savedMovies.some(movie => {
      const savedTitle =
        typeof movie === "string" ? movie : movie.title

      return savedTitle === title
    })

    if (alreadyAdded) return

    savedMovies.push(selectedMovie)

    localStorage.setItem(
      "watchlist",
      JSON.stringify(savedMovies)
    )

    setAddedMovies(previous => [...previous, title])
  }

  return (
    <>
      <header>
        <a href="../index.html" className="logo">CineMatch</a>

        <nav>
          <ul>
            <li><a href="../index.html">Home</a></li>
            <li><a href="./">Quiz</a></li>
            <li><a href="../catalog.html">Catalog</a></li>
            <li><a href="../watchlist.html">My list</a></li>
            <li><a href="../submit.html">Suggest a Movie</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="quiz">
          <h1>Movie Quiz</h1>
          <p>Choose what you like and we'll find the movie for you.</p>

          <form id="quiz-form" onSubmit={handleSubmit}>
            <label htmlFor="mood">What's your mood?</label>
            <select
              id="mood"
              name="mood"
              value={choices.mood}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="excited">Excited</option>
              <option value="scared">Scared</option>
            </select>

            <label htmlFor="genre">Which genre do you prefer?</label>
            <select
              id="genre"
              name="genre"
              value={choices.genre}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Animation">Animation</option>
              <option value="Action">Action</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Romance">Romance</option>
              <option value="Horror">Horror</option>
              <option value="Thriller">Thriller</option>
            </select>

            <label htmlFor="duration">How much time do you have?</label>
            <select
              id="duration"
              name="duration"
              value={choices.duration}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="short">A little (under 100 min)</option>
              <option value="medium">Some (100-140 min)</option>
              <option value="long">A lot (over 140 min)</option>
            </select>

            <label htmlFor="era">From which era?</label>
            <select
              id="era"
              name="period"
              value={choices.period}
              onChange={handleChange}
            >
              <option value="">-- Select --</option>
              <option value="classic">Classic (before 1990)</option>
              <option value="modern">Modern (1990-2010)</option>
              <option value="new">New (after 2010)</option>
            </select>

            <div className="buttons">
              <button type="submit" className="btn">Find movies</button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Start over
              </button>
            </div>
          </form>
        </section>

        <section className="results">
          <h2>Results</h2>
          <p id="message">{message}</p>

          <div id="movie-list">
            {results.map(movie => {
              const percent = Math.round(
                (movie.score / selectedCount) * 100
              )

              const isAdded = addedMovies.includes(movie.title)

              return (
                <article className="card" key={movie.title}>
                  <img
                    src={movie.image}
                    alt={`Poster of ${movie.title}`}
                  />

                  <h3>{movie.title}</h3>
                  <p>{movie.genre} · {movie.year} · {movie.minutes} min</p>
                  <p className="score">Match: {percent}%</p>

                  <button
                    className="btn add"
                    type="button"
                    onClick={() => addToWatchlist(movie.title)}
                    disabled={isAdded}
                  >
                    {isAdded ? '✓ Added' : '+ Add to list'}
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 CineMatch - Projekt ekipor</p>
      </footer>
    </>
  )
}

export default App
