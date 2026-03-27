import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  { icon: "🗺️", title: "Smart Itinerary", desc: "Plan day-by-day with activities, locations, and timing." },
  { icon: "💰", title: "Budget Tracker", desc: "Track planned vs actual spending across all categories." },
  { icon: "🧳", title: "Packing Lists", desc: "Never forget essentials with smart packing checklists." },
  { icon: "📊", title: "Trip Analytics", desc: "Get insights across all your journeys at a glance." },
  { icon: "📸", title: "Photo Memories", desc: "Capture and organize your travel photos." },
  { icon: "🌍", title: "Travel Tips", desc: "Get destination-specific tips and recommendations." },
];

const DESTINATIONS = [
  { name: "Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80", trips: "12k+ trips", price: "From $499" },
  { name: "Tokyo", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80", trips: "9k+ trips", price: "From $699" },
  { name: "Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80", trips: "18k+ trips", price: "From $599" },
  { name: "New York", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80", trips: "22k+ trips", price: "From $399" },
  { name: "Rome", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80", trips: "15k+ trips", price: "From $549" },
  { name: "Sydney", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=80", trips: "11k+ trips", price: "From $799" },
];

const TRAVEL_TIPS = [
  { title: "Pack Smart", desc: "Roll your clothes to save space and reduce wrinkles.", icon: "🧳" },
  { title: "Local Currency", desc: "Always carry some local currency for small purchases.", icon: "💰" },
  { title: "Travel Insurance", desc: "Protect yourself against unexpected cancellations.", icon: "🛡️" },
  { title: "Offline Maps", desc: "Download maps before your trip for offline navigation.", icon: "🗺️" },
];

const TESTIMONIALS = [
  { name: "Sarah Johnson", location: "New York", text: "Wanderly made planning my Europe trip so easy! The itinerary builder is fantastic.", rating: 5, avatar: "S" },
  { name: "Mike Chen", location: "Singapore", text: "Best travel planning app I've ever used. The budget tracker saved me money!", rating: 5, avatar: "M" },
  { name: "Emma Watson", location: "London", text: "Love the packing list feature! Never forget anything again.", rating: 4, avatar: "E" },
];

const Home = () => {
  const { user } = useAuth();
  const [activeTip, setActiveTip] = useState(0);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <span className="hero-badge">✈ The Smart Travel Companion</span>
          <h1 className="hero-title">
            Plan Your<br />
            <span className="hero-accent">Dream Trips</span><br />
            Effortlessly
          </h1>
          <p className="hero-sub">
            Organize itineraries, track budgets, manage packing lists,
            and create unforgettable adventures — all in one place.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn-primary">Go to Dashboard →</Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">Start Planning Free</Link>
                <Link to="/login" className="btn-secondary">Login</Link>
              </>
            )}
          </div>
          <div className="hero-stats">
            <div><strong>50k+</strong><span>Trips Planned</span></div>
            <div><strong>120+</strong><span>Countries</span></div>
            <div><strong>4.9★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card floating">
            <div className="hc-img" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=300&q=80)` }} />
            <div className="hc-body">
              <h4>Santorini Escape</h4>
              <p>📍 Greece • 7 days</p>
              <div className="hc-bar"><div style={{ width: "68%", background: "#10b981" }} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Everything You Need to Travel Better</h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destinations">
        <h2>Popular Destinations</h2>
        <div className="destinations-grid">
          {DESTINATIONS.map((d) => (
            <div key={d.name} className="dest-card" style={{ backgroundImage: `url(${d.img})` }}>
              <div className="dest-overlay">
                <h3>{d.name}</h3>
                <span>{d.trips}</span>
                <span className="dest-price">{d.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW: Travel Tips Section */}
      <section className="tips-section">
        <h2>✈️ Travel Tips & Tricks</h2>
        <p className="tips-subtitle">Expert advice to make your journey smoother</p>
        <div className="tips-grid">
          {TRAVEL_TIPS.map((tip, index) => (
            <div 
              key={tip.title} 
              className="tip-card"
              onMouseEnter={() => setActiveTip(index)}
            >
              <div className="tip-icon">{tip.icon}</div>
              <h3>{tip.title}</h3>
              <p>{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEW: Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Travelers Say</h2>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-avatar">
                <span>{t.avatar}</span>
              </div>
              <div className="testimonial-content">
                <p>"{t.text}"</p>
                <div className="testimonial-rating">
                  {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
                </div>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW: How It Works Section */}
      <section className="how-it-works">
        <h2>How Wanderly Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up for free and start planning</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Plan Your Trip</h3>
            <p>Add destinations, dates, and budget</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Build Itinerary</h3>
            <p>Create day-by-day activities</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Track & Enjoy</h3>
            <p>Monitor budget and pack smart</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready for Your Next Adventure?</h2>
        <p>Join thousands of travelers who plan smarter with Wanderly.</p>
        <Link to="/register" className="btn-primary">Create Free Account →</Link>
      </section>
    </div>
  );
};

export default Home;