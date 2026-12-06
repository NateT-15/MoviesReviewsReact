import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Genre {
    id: number;
    title: string;
}

interface AudienceRating {
    id: number;
    title: string;
}

interface Movie {
    id: number;
    title: string;
    description: string;
    genre: Genre;
    audienceRating: AudienceRating;
}

export default function Home() {

    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {

        fetch("https://localhost:7220/api/movies")
            .then(response => response.json())
            .then(data => setMovies(data));

    }, []);

    return (
        <>
            <header className="bg-dark text-white p-3">
                <h1>Take 7 Reviews</h1>
            </header>

            <main className="container mt-4">

                <h2>Movies</h2>

                {movies.map(movie => (
                    <div key={movie.id}>
                        <h4>
                            <Link to={`/movies/${movie.id}`}>
                                {movie.title}
                            </Link>
                        </h4>

                        <p>
                            Genre: {movie.genre.title}
                        </p>

                        <p>
                            Rating: {movie.audienceRating.title}
                        </p>

                        <hr />
                    </div>
                ))}

            </main>

            <footer className="bg-dark text-white p-3 mt-5">
                © 2026 Take 7 Reviews
            </footer>
        </>
    );
}