import React, { useState, useEffect, useCallback } from "react";
import { getTrips, deleteTrip, createTrip, updateTrip } from "../api/api";
import TripCard from "../components/TripCard";
import TripModal from "../components/TripModal";

const SORTS = [
  { label: "Newest First", value: "-createdAt" },
  { label: "Oldest First", value: "createdAt" },
  { label: "Start Date", value: "startDate" },
  { label: "A–Z", value: "title" },
];

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("-createdAt");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTrip, setEditTrip] = useState(null);

  const fetchTrips = useCallback(async () => {
    setLoading(true);
    try {
      const params = { sort };
      if (filter !== "all") params.status = filter;
      if (search) params.search = search;
      const { data } = await getTrips(params);
      setTrips(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filter, search, sort]);

  useEffect(() => { fetchTrips(); }, [fetchTrips]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this trip?")) return;
    await deleteTrip(id);
    fetchTrips();
  };

  const handleModalSubmit = async (data) => {
    if (editTrip) {
      await updateTrip(editTrip._id, data);
    } else {
      await createTrip(data);
    }
    setModalOpen(false);
    setEditTrip(null);
    fetchTrips();
  };

  return (
    <div className="trips-page">
      <div className="page-header">
        <div>
          <h1>My Trips</h1>
          <p>{trips.length} trip{trips.length !== 1 ? "s" : ""} found</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditTrip(null); setModalOpen(true); }}>
          + New Trip
        </button>
      </div>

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
        <div className="toolbar-right">
          <input
            className="search-input"
            placeholder="🔍 Search trips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className="skeleton-card" />)}
        </div>
      ) : trips.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✈️</div>
          <h3>No trips found</h3>
          <p>Try a different filter or create a new trip!</p>
          <button className="btn-primary" onClick={() => setModalOpen(true)}>Plan a Trip</button>
        </div>
      ) : (
        <div className="trips-grid">
          {trips.map((trip) => (
            <TripCard
              key={trip._id}
              trip={trip}
              onDelete={handleDelete}
              onEdit={() => { setEditTrip(trip); setModalOpen(true); }}
            />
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

export default Trips;