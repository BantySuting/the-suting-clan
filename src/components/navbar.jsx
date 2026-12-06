
import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="logo">🌳</span>
        <h2>The Suting Clan</h2>
      </div>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#history">History</a>
        <a href="#family-tree">Family Tree</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>

      <button className="join-button">
        Join Us
      </button>
    </header>
  );
}

export default Navbar;
