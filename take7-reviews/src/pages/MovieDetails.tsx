import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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
            <header className="bg-dark text-white p-3">
                <h1>Take 7 Reviews</h1>
            </header>

            <main className="container mt-4">

                <h2>{movie.title}</h2>

                <p>
                    Genre: {movie.genre.title}
                </p>

                <p>
                    Audience Rating: {movie.audienceRating.title}
                </p>

                <p>
                    Runtime: {movie.runtimeMinutes} minutes
                </p>

                <p>
                    {movie.description}
                </p>

                <hr />

                <h3>Critic Reviews</h3>

                {movie.criticReviews.length === 0 ? (
                    <p>No published reviews yet.</p>
                ) : (
                    movie.criticReviews.map(review => (
                        <div key={review.id}>

                            <h5>
                                {review.user.name}
                            </h5>

                            <p>
                                Score: {review.rating}/10
                            </p>

                            <p>
                                {review.description}
                            </p>

                            <hr />

                        </div>
                    ))
                )}

            </main>

            <footer className="bg-dark text-white p-3 mt-5">
                © 2026 Take 7 Reviews
            </footer>
        </>
    );
}