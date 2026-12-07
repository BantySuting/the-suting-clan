import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    return (
        <header className="navbar">

            <div className="brand">
                <span className="logo">🌳</span>
                <h2>The Suting Clan</h2>
            </div>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <a href="/#about">About</a>
                <a href="/#history">History</a>
                <a href="/#family-tree">Family Tree</a>
                <a href="/#gallery">Gallery</a>
                <a href="/#contact">Contact</a>
            </nav>

            <Link to="/register" className="join-button">
                Join Us
            </Link>

        </header>
    );
}

export default Navbar;