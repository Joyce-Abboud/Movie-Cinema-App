import { useEffect, useState } from "react";

import MovieCard from "./MovieCard";
import './App.css';
import SearchIcon from './search.svg'

//e1c2daed

const API_URL = 'https://www.omdbapi.com/?apikey=e1c2daed';

const App = () => {

    const [movies, setMovies] = useState([]);
    const [allMovies, setAllMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState([]);

    const searchMovies = async (title) => {
        const response = await fetch(`${API_URL}&s=${title}`);
        const data = await response.json();

        const results = data.Search || [];
        setMovies(results);
        setAllMovies(results);
        console.log(data.Search);
    }

    useEffect(() => {
        searchMovies("Spiderman");
    }, []);


    const searchMoviesByGenre = async (genre) => {
        const base = allMovies.length
            ? allMovies
            : ((await (await fetch(`${API_URL}&s=${encodeURIComponent(searchTerm || "Movie")}`)).json()).Search || []);

        const details = await Promise.all(
            base.map((m) => fetch(`${API_URL}&i=${m.imdbID}`).then((r) => r.json()))
        );

        const filtered = details
            .filter((d) => d.Genre && d.Genre.toLowerCase().includes(genre.toLowerCase()))
            .map((d) => ({
                imdbID: d.imdbID,
                Title: d.Title,
                Year: d.Year,
                Type: d.Type,
                Poster: d.Poster,
                Rated: d.Rated,
            }));

        setMovies(filtered);
    };

    const [artistTerm, setArtistTerm] = useState("");

    const searchMoviesByActor = async (actor) => {
        const query = String(actor || "").trim();
        if (!query) return;

        const base = allMovies.length
            ? allMovies
            : ((await (await fetch(`${API_URL}&s=${encodeURIComponent(searchTerm || "Movie")}`)).json()).Search || []);

        const details = await Promise.all(
            base.map((m) => fetch(`${API_URL}&i=${m.imdbID}`).then((r) => r.json()))
        );

        const filtered = details
            .filter((d) => d.Actors && d.Actors.toLowerCase().includes(query.toLowerCase()))
            .map((d) => ({
                imdbID: d.imdbID,
                Title: d.Title,
                Year: d.Year,
                Type: d.Type,
                Poster: d.Poster,
                Rated: d.Rated,
            }));

        setMovies(filtered);
    };

    return (
        <div className="bigApp">
            <div className="menu">
                <h1>MovieLand</h1>
                <span>Genre</span>
                <ul>
                    <li onClick={() => searchMoviesByGenre("action")}><i class="fa-solid fa-hand-fist"></i>Action</li>
                    <li onClick={() => searchMoviesByGenre("adventure")}><i class="fa-solid fa-compass"></i>Adventure</li>
                    <li onClick={() => searchMoviesByGenre("animation")}><i class="fa-solid fa-child"></i>Animation</li>
                    <li onClick={() => searchMoviesByGenre("comedy")}><i class="fa-solid fa-face-grin-tongue-wink"></i>Comedy</li>
                    <li onClick={() => searchMoviesByGenre("crime")}><i class="fa-solid fa-gun"></i>Crime</li>
                    <li onClick={() => searchMoviesByGenre("documentary")}><i class="fa-solid fa-film"></i>Documentary</li>
                    <li onClick={() => searchMoviesByGenre("drama")}><i class="fa-solid fa-masks-theater"></i>Drama</li>
                    <li onClick={() => searchMoviesByGenre("family")}><i class="fa-solid fa-people-roof"></i>Family</li>
                    <li onClick={() => searchMoviesByGenre("fantasy")}><i class="fa-solid fa-dragon"></i>Fantasy</li>
                    <li onClick={() => searchMoviesByGenre("history")}><i class="fa-solid fa-hourglass-start"></i>History</li>
                    <li onClick={() => searchMoviesByGenre("horror")}><i class="fa-solid fa-skull"></i>Horror</li>
                    <li onClick={() => searchMoviesByGenre("music")}><i class="fa-solid fa-music"></i>Music</li>
                    <li onClick={() => searchMoviesByGenre("mystery")}><i class="fa-solid fa-user-secret"></i>Mystery</li>
                    <li onClick={() => searchMoviesByGenre("romance")}><i class="fa-solid fa-heart"></i>Romance</li>
                    <li onClick={() => searchMoviesByGenre("science fiction")}><i class="fa-solid fa-user-astronaut"></i>Science Fiction</li>
                    <li onClick={() => searchMoviesByGenre("tv movie")}><i class="fa-solid fa-tv"></i>TV Movie</li>
                    <li onClick={() => searchMoviesByGenre("thriller")}><i class="fa-solid fa-explosion"></i>Thriller</li>
                    <li onClick={() => searchMoviesByGenre("war")}><i class="fa-solid fa-jet-fighter"></i>War</li>
                    <li onClick={() => searchMoviesByGenre("western")}><i class="fa-solid fa-hat-cowboy"></i>Western</li>
                </ul>
            </div>
            <div className="app">
                <h1>MovieLand</h1>

                <div className="search">
                    <input
                        type="text"
                        placeholder="search for movies"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                                const query = String(searchTerm).trim();
                                if (query) searchMovies(searchTerm);
                            }
                        }}
                    />

                    <img src={SearchIcon}
                        alt="search"
                        onClick={() => { searchMovies(searchTerm) }} />
                    <input
                        type="text"
                        placeholder="Search by artist"
                        value={artistTerm}
                        onChange={(e) => setArtistTerm(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                                searchMoviesByActor(artistTerm);
                            }
                        }}
                    />
                    <img
                        src={SearchIcon}
                        alt="search by artist"
                        onClick={() => searchMoviesByActor(artistTerm)}
                    />


                </div>



                {
                    movies?.length > 0
                        ? (
                            <div className="container">
                                {movies.map((movie) => (
                                    <MovieCard key={movie.imdbID} movie={movie} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty">
                                <h2>No movies found</h2>
                            </div>
                        )
                }

            </div>
        </div>
    );
}

export default App;