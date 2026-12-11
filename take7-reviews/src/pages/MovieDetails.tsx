import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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

interface User {
    name: string;
}

interface CriticReview {
    id: number;
    description: string;
    rating: number;
    user: User;
}

interface Movie {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    runtimeMinutes: number;
    releaseDate: string;
    genre: Genre;
    audienceRating: AudienceRating;
    criticReviews: CriticReview[];
}

export default function MovieDetails() {

    const { id } = useParams();

    const [movie, setMovie] = useState<Movie | null>(null);

    useEffect(() => {

        fetch(`https://localhost:7220/api/movies/${id}`)
            .then(response => response.json())
            .then(data => setMovie(data));

    }, [id]);

    if (!movie) {
        return <p>Loading...</p>;
    }

    return (
        <>
        <header className="site-header p-3">
        <div className="container">

            <div className="row align-items-center">

                <div className="col-3">
                    <Link to="/"
                        className="btn btn-outline-light btn-sm">
                        ← Back
                    </Link>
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

                <div className="col-md-4">
                    <img src={movie.imageUrl} alt={movie.title} className="img-fluid rounded shadow"/>
                </div>
        
                <div className="col-md-8">
                    <h1>{movie.title}</h1>
                    <p>
                        <strong>Genre:</strong>
                        {" "}
                        {movie.genre.title}
                    </p>
        
                    <p>
                        <strong>Audience Rating:</strong>
                        {" "}
                        {movie.audienceRating.title}
                    </p>
        
                    <p>
                        <strong>Runtime:</strong>
                        {" "}
                        {movie.runtimeMinutes} minutes
                    </p>
        
                    <p>
                        <strong>Release Date:</strong>
                        {" "}
                        {new Date(movie.releaseDate)
                            .toLocaleDateString()}
                    </p>
                </div>
            </div>
            
        <div className="card movie-card mt-5">
            <div className="card-body">

                <h3>Description</h3>
                <p>
                    {movie.description}
                </p>
            </div>

        </div>
        
        <div className="mt-5">

            <h2>Critic Reviews</h2>

            {movie.criticReviews.length === 0 ? (
                <p>No published reviews yet.</p>
            ) : (

                movie.criticReviews.map(review => (

                    <div key={review.id} className="card movie-card mb-3">

                        <div className="card-body">
                            <h5>
                                {review.user.name}
                            </h5>

                            <p className="score">
                                Score: {review.rating}/10
                            </p>

                            <p>
                                {review.description}
                            </p>
                        </div>
                        
                    </div>
                )))}
        </div>
                
            </main>
            
            <footer className="site-header p-3">
                © 2026 Take 7 Reviews
            </footer>
        </>
    );
}