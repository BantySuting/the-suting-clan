
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3>The Suting Clan</h3>

      <p>United Across Generations</p>

      <p className="copyright">
        © {new Date().getFullYear()} The Suting Clan.
        All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
