import {Button, Card} from 'react-bootstrap'

function MovieCard({movie, percent, isAdded, onAdd}) {
    return (
        <Card as="article">
            <Card.Img src={movie.image} alt={`Poster og ${movie.title}`}/>
            <h3>{movie.title}</h3>
            <p>{movie.genre} · {movie.year} · {movie.minutes} min</p>
            <p className="score">Match: {percent}%</p>
            <Button type="button" onClick={()=>onAdd(movie.title)} disabled={isAdded}>
                {isAdded ? '✔ Added' : '+ Add to list'}
            </Button>
        </Card>
    )
}

export default MovieCard