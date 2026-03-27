import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getTrips, getTripStats, deleteTrip, createTrip, updateTrip } from "../api/api";
import TripCard from "../components/TripCard";
import TripModal from "../components/TripModal";

const StatCard = ({ icon, label, value, color }) => (
  <div className="stat-card" style={{ borderTopColor: color }}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-body">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTrip, setEditTrip] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== "all") params.status = filter;
      if (search) params.search = search;
      const [tripsRes, statsRes] = await Promise.all([getTrips(params), getTripStats()]);
      setTrips(tripsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this trip? This cannot be undone.")) return;
    await deleteTrip(id);
    fetchData();
  };

  const handleModalSubmit = async (data) => {
    if (editTrip) {
      await updateTrip(editTrip._id, data);
    } else {
      await createTrip(data);
    }
    setModalOpen(false);
    setEditTrip(null);
    fetchData();
  };

  const openEdit = (trip) => { setEditTrip(trip); setModalOpen(true); };
  const openNew = () => { setEditTrip(null); setModalOpen(true); };

  const upcoming = trips.filter((t) => t.status === "upcoming" || t.status === "ongoing").slice(0, 1)[0];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
          <p className="dashboard-sub">Here's an overview of your travel plans</p>
        </div>
        <button onClick={openNew} className="btn-primary">+ New Trip</button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="🌍" label="Total Trips" value={stats.total || 0} color="#6366f1" />
        <StatCard icon="📅" label="Upcoming" value={stats.upcoming || 0} color="#3b82f6" />
        <StatCard icon="✅" label="Completed" value={stats.completed || 0} color="#10b981" />
        <StatCard icon="🗺️" label="Countries" value={stats.countries || 0} color="#f59e0b" />
        <StatCard icon="📆" label="Days Traveled" value={stats.totalDays || 0} color="#ec4899" />
        <StatCard icon="💰" label="Total Budget" value={`$${(stats.totalBudget || 0).toLocaleString()}`} color="#8b5cf6" />
      </div>

      {/* Upcoming banner */}
      {upcoming && (
        <div
          className="upcoming-banner"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url(${upcoming.coverImage || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"})`,
          }}
        >
          <div className="upcoming-info">
            <span className="upcoming-badge">
              {upcoming.status === "ongoing" ? "🟢 Ongoing" : "🔵 Coming Up"}
            </span>
            <h2>{upcoming.title}</h2>
            <p>📍 {upcoming.destination} • {upcoming.duration} days</p>
            <p>🗓 {new Date(upcoming.startDate).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
          </div>
          <Link to={`/trips/${upcoming._id}`} className="btn-view-white">View Trip →</Link>
        </div>
      )}

      {/* Filters & Search */}
      <div className="trips-toolbar">
        <div className="filter-tabs">
          {["all", "planning", "upcoming", "ongoing", "completed", "cancelled"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          placeholder="🔍 Search trips..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Trips Grid */}
      {loading ? (
        <div className="loading-grid">
          {[1, 2, 3].map((n) => <div key={n} className="skeleton-card" />)}
        </div>
      ) : trips.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🌏</div>
          <h3>No trips yet</h3>
          <p>Start planning your next adventure!</p>
          <button onClick={openNew} className="btn-primary">Plan a Trip</button>
        </div>
      ) : (
        <div className="trips-grid">
          {trips.map((trip) => (
            <TripCard key={trip._id} trip={trip} onDelete={handleDelete} onEdit={() => openEdit(trip)} />
          ))}
        </div>
      )}

      <TripModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditTrip(null); }}
        onSubmit={handleModalSubmit}
        initialData={editTrip}
      />
    </div>
  );
};

export default Dashboard;