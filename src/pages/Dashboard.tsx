
type Props = {
  goToSearch: () => void;
};

export default function Dashboard({ goToSearch }: Props) {
  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Book Smarter with <span>HotelMind</span>
          </h1>

          <p>
            Your AI-powered hotel booking assistant that understands your
            preferences and finds the best stays for you.
          </p>

          {/* ✅ CONNECTED BUTTON */}
          <button className="hero-btn" onClick={goToSearch}>
            Search Hotels
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h2>0</h2>
          <p>Total Bookings</p>
        </div>
        <div className="stat-card">
          <h2>0</h2>
          <p>Active Reservations</p>
        </div>
        <div className="stat-card">
          <h2>$0</h2>
          <p>Amount Spent</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Smart Stay?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            🤖
            <h3>AI Travel Assistant</h3>
            <p>
              Chat naturally and let our AI understand your intent and book for
              you.
            </p>
          </div>

          <div className="feature-card">
            ⚡
            <h3>Smart Recommendations</h3>
            <p>
              Personalized hotel suggestions based on your budget and travel
              style.
            </p>
          </div>

          <div className="feature-card">
            🔒
            <h3>Secure & Reliable</h3>
            <p>
              Safe bookings with structured workflows and trusted integrations.
            </p>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations">
        <h2>Popular Destinations</h2>
        <div className="destination-grid">
          <div className="destination-card">Goa</div>
          <div className="destination-card">Delhi</div>
          <div className="destination-card">Mumbai</div>
          <div className="destination-card">Udaipur</div>
        </div>
      </section>
    </div>
  );
}