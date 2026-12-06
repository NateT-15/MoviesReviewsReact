import { useParams } from "react-router-dom";

export default function MovieDetails() {

    const { id } = useParams();

    return (
        <>
            <header className="bg-dark text-white p-3">
                <h1>Take 7 Reviews</h1>
            </header>

            <main className="container mt-4">

                <h2>Movie Details</h2>

                <p>
                    Movie ID: {id}
                </p>

            </main>

            <footer className="bg-dark text-white p-3 mt-5">
                © 2026 Take 7 Reviews
            </footer>
        </>
    );
}