import React from "react";
import { Link } from "react-router-dom";

const STATUS_COLORS = {
  planning: "#f59e0b",
  upcoming: "#3b82f6",
  ongoing: "#10b981",
  completed: "#6366f1",
  cancelled: "#ef4444",
};

const DESTINATION_IMAGES = {
  default: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80",
};

const TripCard = ({ trip, onDelete }) => {
  const duration = trip.duration || 0;
  const spent = trip.budget?.reduce((s, i) => s + (i.actualAmount || 0), 0) || 0;
  const budgetPct = trip.totalBudget ? Math.min(100, (spent / trip.totalBudget) * 100) : 0;

  return (
    <div className="trip-card">
      <div
        className="trip-card-cover"
        style={{
          backgroundImage: `url(${trip.coverImage || DESTINATION_IMAGES.default})`,
        }}
      >
        <span className="trip-status" style={{ background: STATUS_COLORS[trip.status] }}>
          {trip.status}
        </span>
        {trip.tags?.slice(0, 2).map((tag) => (
          <span key={tag} className="trip-tag">{tag}</span>
        ))}
      </div>

      <div className="trip-card-body">
        <h3 className="trip-title">{trip.title}</h3>
        <p className="trip-destination">
          📍 {trip.destination}{trip.country ? `, ${trip.country}` : ""}
        </p>

        <div className="trip-dates">
          <span>🗓 {new Date(trip.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          <span>→</span>
          <span>{new Date(trip.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          <span className="trip-duration">{duration}d</span>
        </div>

        {trip.totalBudget > 0 && (
          <div className="trip-budget">
            <div className="budget-labels">
              <span>Budget</span>
              <span>${spent.toLocaleString()} / ${trip.totalBudget.toLocaleString()}</span>
            </div>
            <div className="budget-bar">
              <div
                className="budget-fill"
                style={{
                  width: `${budgetPct}%`,
                  background: budgetPct > 90 ? "#ef4444" : budgetPct > 70 ? "#f59e0b" : "#10b981",
                }}
              />
            </div>
          </div>
        )}

        <div className="trip-card-actions">
          <Link to={`/trips/${trip._id}`} className="btn-view">View Details</Link>
          <Link to={`/trips/${trip._id}/edit`} className="btn-edit">Edit</Link>
          <button onClick={() => onDelete(trip._id)} className="btn-delete">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default TripCard;