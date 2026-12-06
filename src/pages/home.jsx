
import "../styles/home.css";

function Home() {
  return (
    <main id="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tagline">
            OUR ROOTS • OUR HERITAGE • OUR FUTURE
          </p>

          <h1>One Clan. Many Generations.</h1>

          <p className="hero-description">
            Preserving our heritage, celebrating our
            identity and connecting the Suting family
            across generations.
          </p>

          <div className="hero-buttons">
            <a href="#history" className="primary-button">
              Explore Our History
            </a>

            <a href="#family-tree" className="secondary-button">
              Discover Our Family
            </a>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="introduction" id="about">
        <h2>Welcome to The Suting Clan</h2>

        <p>
          A digital home dedicated to preserving our
          family history, strengthening relationships
          and connecting future generations.
        </p>
      </section>

      {/* Features Section */}
      <section className="features">

        <article className="feature-card" id="history">
          <span>📖</span>
          <h3>Our History</h3>
          <p>Discover our roots and ancestral heritage.</p>
        </article>

        <article className="feature-card" id="family-tree">
          <span>🌳</span>
          <h3>Family Tree</h3>
          <p>Explore family relationships across generations.</p>
        </article>

        <article className="feature-card">
          <span>🤝</span>
          <h3>Our Community</h3>
          <p>Connect with members of the Suting Clan.</p>
        </article>

      </section>

    </main>
  );
}

export default Home;
