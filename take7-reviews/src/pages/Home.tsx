import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/take7_logo.png";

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
    imageUrl: string;
    averageScore: number;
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
        <header className="site-header p-3">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-3">
                    </div>

                    <div className="col-6 text-center">
                        <h1 className="mb-0">
                            Take 7 Reviews
                        </h1>
                    </div>

                    <div className="col-3 text-end">
                        <img src={logo} alt="Take 7 Logo" className="header-logo"/>
                    </div>

                </div>
            </div>
        </header>

            <main className="container mt-4">

            <div className="row">
                {movies.map(movie => (

                    <div key={movie.id} className="col-lg-4 col-md-6 mb-4">

                        <div className="card movie-card h-100">
                            <img src={movie.imageUrl} alt={movie.title}
                                className="card-img-top movie-poster"/>

                            <div className="card-body text-center">
                                <h4>
                                    <Link
                                        to={`/movies/${movie.id}`}
                                        className="movie-link">
                                        {movie.title}
                                    </Link>
                                </h4>

                                <p className="score">
                                    Critic Score:
                                    {" "}
                                    {movie.averageScore.toFixed(1)}/10
                                </p>

                                <p>
                                    {movie.genre.title}
                                </p>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            </main>

            <footer className="site-footer p-3 mt-5">
                © 2026 Take 7 Reviews
            </footer>
        </>
    );
}