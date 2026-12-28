import { useEffect, useState } from "react";

const MovieCard = ({ movie }) => {
    const [rated, setRated] = useState(movie.Rated);

    useEffect(() => {
        fetch(`https://www.omdbapi.com/?apikey=e1c2daed&i=${movie.imdbID}`)
            .then((res) => res.json())
            .then((data) => setRated(data.Rated));
    }, [movie.imdbID]);

    return (
        <div className="movie">
            <div>
                <p>{movie.Year}</p>
            </div>
            <div>
                <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400'} alt={movie.Title} />
            </div>

            <div >
                <span>{movie.Type}</span>
                <h3>{movie.Title}</h3>
                <span>{rated}</span>
            </div>
        </div>
    );
}

export default MovieCard;