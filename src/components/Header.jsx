import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <h1>Which Element Are you?</h1>
            <p>(Based on completely random things)</p>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/quiz">Quiz</Link>
            </nav>
        </header>


    );
}