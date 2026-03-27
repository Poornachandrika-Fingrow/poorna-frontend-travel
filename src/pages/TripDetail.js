import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  getTripById, updateTrip, deleteTrip,
  addDay, deleteDay, addActivity, deleteActivity,
  getBudget, addBudgetItem, updateBudgetItem, deleteBudgetItem,
  addPackingItem, togglePackingItem,
} from "../api/api";

const TABS = ["Overview", "Itinerary", "Budget", "Packing", "Notes"];

const CATEGORY_ICONS = {
  sightseeing: "🏛️", food: "🍜", transport: "🚌",
  accommodation: "🏨", activity: "🎯", other: "📌",
};

const BUDGET_ICONS = {
  flights: "✈️", accommodation: "🏨", food: "🍽️",
  transport: "🚌", activities: "🎡", shopping: "🛍️", other: "💼",
};

const TripDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [budget, setBudget] = useState({ budget: [], totalBudget: 0, totalSpent: 0 });
  const [tab, setTab] = useState("Overview");
  const [loading, setLoading] = useState(true);
  const [newDay, setNewDay] = useState({ title: "", date: "", notes: "" });
  const [showDayForm, setShowDayForm] = useState(false);
  const [newActivity, setNewActivity] = useState({ title: "", time: "", location: "", description: "", category: "sightseeing", cost: 0 });
  const [activeDay, setActiveDay] = useState(null);
  const [newBudget, setNewBudget] = useState({ category: "flights", description: "", plannedAmount: "", actualAmount: "", isPaid: false });
  const [showBudgetForm, setShowBudgetForm] = useState(false);
  const [newPackItem, setNewPackItem] = useState("");
  const [notes, setNotes] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  const fetchTrip = useCallback(async () => {
    try {
      const [tripRes, budgetRes] = await Promise.all([getTripById(id), getBudget(id)]);
      setTrip(tripRes.data);
      setBudget(budgetRes.data);
      setNotes(tripRes.data.notes || "");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchTrip(); }, [fetchTrip]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this trip permanently?")) return;
    await deleteTrip(id);
    navigate("/dashboard");
  };

  // Itinerary
  const handleAddDay = async (e) => {
    e.preventDefault();
    await addDay(id, { ...newDay, dayNumber: (trip.itinerary?.length || 0) + 1 });
    setNewDay({ title: "", date: "", notes: "" });
    setShowDayForm(false);
    fetchTrip();
  };

  const handleDeleteDay = async (dayId) => {
    await deleteDay(id, dayId);
    fetchTrip();
  };

  const handleAddActivity = async (e, dayId) => {
    e.preventDefault();
    await addActivity(id, dayId, newActivity);
    setNewActivity({ title: "", time: "", location: "", description: "", category: "sightseeing", cost: 0 });
    setActiveDay(null);
    fetchTrip();
  };

  const handleDeleteActivity = async (dayId, actId) => {
    await deleteActivity(id, dayId, actId);
    fetchTrip();
  };

  // Budget
  const handleAddBudget = async (e) => {
    e.preventDefault();
    await addBudgetItem(id, { ...newBudget, plannedAmount: Number(newBudget.plannedAmount), actualAmount: Number(newBudget.actualAmount) });
    setNewBudget({ category: "flights", description: "", plannedAmount: "", actualAmount: "", isPaid: false });
    setShowBudgetForm(false);
    fetchTrip();
  };

  const handleTogglePaid = async (itemId, currentVal) => {
    await updateBudgetItem(id, itemId, { isPaid: !currentVal });
    fetchTrip();
  };

  const handleDeleteBudget = async (itemId) => {
    await deleteBudgetItem(id, itemId);
    fetchTrip();
  };

  // Packing
  const handleAddPack = async (e) => {
    e.preventDefault();
    if (!newPackItem.trim()) return;
    await addPackingItem(id, newPackItem.trim());
    setNewPackItem("");
    fetchTrip();
  };

  const handleTogglePack = async (itemId, packed) => {
    await togglePackingItem(id, itemId, !packed);
    fetchTrip();
  };

  // Notes
  const handleSaveNotes = async () => {
    setSavingNotes(true);
    await updateTrip(id, { notes });
    setSavingNotes(false);
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!trip) return <div className="error-state">Trip not found. <Link to="/dashboard">Go back</Link></div>;

  const spent = budget.budget?.reduce((s, i) => s + (i.actualAmount || 0), 0) || 0;
  const planned = budget.budget?.reduce((s, i) => s + (i.plannedAmount || 0), 0) || 0;
  const budgetPct = trip.totalBudget ? Math.min(100, (spent / trip.totalBudget) * 100) : 0;
  const packTotal = trip.packingList?.length || 0;
  const packDone = trip.packingList?.filter((i) => i.packed).length || 0;

  return (
    <div className="trip-detail">
      {/* Hero */}
      <div
        className="trip-detail-hero"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url(${trip.coverImage || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80"})`,
        }}
      >
        <div className="trip-detail-hero-content">
          <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
          <div className="trip-detail-meta">
            <span className="trip-status-badge">{trip.status}</span>
            {trip.tags?.map((t) => <span key={t} className="trip-tag">{t}</span>)}
          </div>
          <h1>{trip.title}</h1>
          <p className="trip-detail-dest">📍 {trip.destination}{trip.country ? `, ${trip.country}` : ""}</p>
          <div className="trip-detail-stats">
            <span>🗓 {new Date(trip.startDate).toLocaleDateString()} → {new Date(trip.endDate).toLocaleDateString()}</span>
            <span>⏱ {trip.duration} days</span>
            <span>💰 {trip.currency} {trip.totalBudget?.toLocaleString()}</span>
          </div>
        </div>
        <div className="trip-detail-actions">
          <Link to={`/trips/${id}/edit`} className="btn-edit-hero">Edit Trip</Link>
          <button onClick={handleDelete} className="btn-delete-hero">Delete</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-bar">
        {TABS.map((t) => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="trip-detail-body">

        {/* OVERVIEW TAB */}
        {tab === "Overview" && (
          <div className="overview-tab">
            <div className="overview-grid">
              <div className="overview-card">
                <h3>About this Trip</h3>
                <p>{trip.description || "No description added."}</p>
              </div>
              <div className="overview-card">
                <h3>Budget Overview</h3>
                <div className="budget-summary">
                  <div className="budget-bar-lg">
                    <div className="budget-fill-lg" style={{ width: `${budgetPct}%`, background: budgetPct > 90 ? "#ef4444" : "#10b981" }} />
                  </div>
                  <div className="budget-labels">
                    <span>Spent: <strong>${spent.toLocaleString()}</strong></span>
                    <span>Budget: <strong>${trip.totalBudget?.toLocaleString()}</strong></span>
                  </div>
                </div>
              </div>
              <div className="overview-card">
                <h3>Packing Progress</h3>
                <div className="pack-progress">
                  <div className="pack-bar">
                    <div className="pack-fill" style={{ width: packTotal ? `${(packDone / packTotal) * 100}%` : "0%" }} />
                  </div>
                  <span>{packDone} / {packTotal} items packed</span>
                </div>
              </div>
              <div className="overview-card">
                <h3>Itinerary Summary</h3>
                <p>{trip.itinerary?.length || 0} days planned, {trip.itinerary?.reduce((s, d) => s + (d.activities?.length || 0), 0) || 0} activities</p>
              </div>
            </div>
          </div>
        )}

        {/* ITINERARY TAB */}
        {tab === "Itinerary" && (
          <div className="itinerary-tab">
            <div className="tab-header">
              <h2>Day-by-Day Itinerary</h2>
              <button className="btn-primary" onClick={() => setShowDayForm(!showDayForm)}>+ Add Day</button>
            </div>

            {showDayForm && (
              <form onSubmit={handleAddDay} className="inline-form">
                <input placeholder="Day title (e.g. Arrival & City Tour)" value={newDay.title} onChange={(e) => setNewDay({ ...newDay, title: e.target.value })} required />
                <input type="date" value={newDay.date} onChange={(e) => setNewDay({ ...newDay, date: e.target.value })} />
                <input placeholder="Notes" value={newDay.notes} onChange={(e) => setNewDay({ ...newDay, notes: e.target.value })} />
                <button type="submit" className="btn-sm-primary">Add Day</button>
                <button type="button" className="btn-sm-cancel" onClick={() => setShowDayForm(false)}>Cancel</button>
              </form>
            )}

            {trip.itinerary?.length === 0 && <div className="empty-state-sm">No days planned yet. Add your first day!</div>}

            {trip.itinerary?.map((day, idx) => (
              <div key={day._id} className="day-card">
                <div className="day-header">
                  <div>
                    <span className="day-number">Day {idx + 1}</span>
                    <h3>{day.title || `Day ${idx + 1}`}</h3>
                    {day.date && <span className="day-date">{new Date(day.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</span>}
                  </div>
                  <div className="day-actions">
                    <button className="btn-icon" onClick={() => setActiveDay(activeDay === day._id ? null : day._id)}>+ Activity</button>
                    <button className="btn-icon-del" onClick={() => handleDeleteDay(day._id)}>🗑</button>
                  </div>
                </div>

                {day.notes && <p className="day-notes">📝 {day.notes}</p>}

                <div className="activities-list">
                  {day.activities?.map((act) => (
                    <div key={act._id} className="activity-item">
                      <span className="act-icon">{CATEGORY_ICONS[act.category] || "📌"}</span>
                      <div className="act-body">
                        <div className="act-top">
                          <strong>{act.title}</strong>
                          {act.time && <span className="act-time">{act.time}</span>}
                          {act.cost > 0 && <span className="act-cost">${act.cost}</span>}
                        </div>
                        {act.location && <span className="act-location">📍 {act.location}</span>}
                        {act.description && <p className="act-desc">{act.description}</p>}
                      </div>
                      <button className="btn-del-sm" onClick={() => handleDeleteActivity(day._id, act._id)}>✕</button>
                    </div>
                  ))}
                </div>

                {activeDay === day._id && (
                  <form onSubmit={(e) => handleAddActivity(e, day._id)} className="activity-form">
                    <h4>Add Activity</h4>
                    <div className="form-row">
                      <input placeholder="Activity title *" value={newActivity.title} onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })} required />
                      <input placeholder="Time (e.g. 09:00)" value={newActivity.time} onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })} />
                    </div>
                    <div className="form-row">
                      <input placeholder="Location" value={newActivity.location} onChange={(e) => setNewActivity({ ...newActivity, location: e.target.value })} />
                      <select value={newActivity.category} onChange={(e) => setNewActivity({ ...newActivity, category: e.target.value })}>
                        {Object.keys(CATEGORY_ICONS).map((c) => <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>)}
                      </select>
                    </div>
                    <div className="form-row">
                      <input placeholder="Description" value={newActivity.description} onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })} />
                      <input type="number" placeholder="Cost ($)" min="0" value={newActivity.cost} onChange={(e) => setNewActivity({ ...newActivity, cost: e.target.value })} />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn-sm-primary">Add Activity</button>
                      <button type="button" className="btn-sm-cancel" onClick={() => setActiveDay(null)}>Cancel</button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}

        {/* BUDGET TAB */}
        {tab === "Budget" && (
          <div className="budget-tab">
            <div className="tab-header">
              <h2>Budget Tracker</h2>
              <button className="btn-primary" onClick={() => setShowBudgetForm(!showBudgetForm)}>+ Add Expense</button>
            </div>

            <div className="budget-overview-cards">
              <div className="budget-ov-card">
                <span>Total Budget</span>
                <strong>${trip.totalBudget?.toLocaleString() || 0}</strong>
              </div>
              <div className="budget-ov-card">
                <span>Planned Spend</span>
                <strong>${planned.toLocaleString()}</strong>
              </div>
              <div className="budget-ov-card">
                <span>Actual Spent</span>
                <strong style={{ color: spent > trip.totalBudget ? "#ef4444" : "#10b981" }}>${spent.toLocaleString()}</strong>
              </div>
              <div className="budget-ov-card">
                <span>Remaining</span>
                <strong style={{ color: trip.totalBudget - spent < 0 ? "#ef4444" : "#10b981" }}>
                  ${(trip.totalBudget - spent).toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="budget-bar-full">
              <div className="budget-fill-full" style={{ width: `${budgetPct}%`, background: budgetPct > 90 ? "#ef4444" : "#10b981" }} />
            </div>

            {showBudgetForm && (
              <form onSubmit={handleAddBudget} className="inline-form">
                <select value={newBudget.category} onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}>
                  {Object.keys(BUDGET_ICONS).map((c) => <option key={c} value={c}>{BUDGET_ICONS[c]} {c}</option>)}
                </select>
                <input placeholder="Description *" value={newBudget.description} onChange={(e) => setNewBudget({ ...newBudget, description: e.target.value })} required />
                <input type="number" placeholder="Planned ($)" min="0" value={newBudget.plannedAmount} onChange={(e) => setNewBudget({ ...newBudget, plannedAmount: e.target.value })} required />
                <input type="number" placeholder="Actual ($)" min="0" value={newBudget.actualAmount} onChange={(e) => setNewBudget({ ...newBudget, actualAmount: e.target.value })} />
                <button type="submit" className="btn-sm-primary">Add</button>
                <button type="button" className="btn-sm-cancel" onClick={() => setShowBudgetForm(false)}>Cancel</button>
              </form>
            )}

            <div className="budget-list">
              {budget.budget?.length === 0 && <div className="empty-state-sm">No expenses added yet.</div>}
              {budget.budget?.map((item) => (
                <div key={item._id} className={`budget-item ${item.isPaid ? "paid" : ""}`}>
                  <span className="budget-cat-icon">{BUDGET_ICONS[item.category] || "💼"}</span>
                  <div className="budget-item-body">
                    <strong>{item.description}</strong>
                    <span className="budget-cat-label">{item.category}</span>
                  </div>
                  <div className="budget-item-amounts">
                    <span className="planned">Planned: ${item.plannedAmount?.toLocaleString()}</span>
                    <span className="actual">Actual: ${item.actualAmount?.toLocaleString()}</span>
                  </div>
                  <div className="budget-item-actions">
                    <button
                      className={`btn-paid ${item.isPaid ? "is-paid" : ""}`}
                      onClick={() => handleTogglePaid(item._id, item.isPaid)}
                    >
                      {item.isPaid ? "✓ Paid" : "Mark Paid"}
                    </button>
                    <button className="btn-del-sm" onClick={() => handleDeleteBudget(item._id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PACKING TAB */}
        {tab === "Packing" && (
          <div className="packing-tab">
            <div className="tab-header">
              <h2>Packing List</h2>
              <span className="pack-count">{packDone}/{packTotal} packed</span>
            </div>

            <div className="pack-progress-lg">
              <div className="pack-bar-lg">
                <div className="pack-fill-lg" style={{ width: packTotal ? `${(packDone / packTotal) * 100}%` : "0%" }} />
              </div>
              <span>{packTotal ? Math.round((packDone / packTotal) * 100) : 0}% complete</span>
            </div>

            <form onSubmit={handleAddPack} className="pack-add-form">
              <input
                placeholder="Add item (e.g. Passport, Sunscreen...)"
                value={newPackItem}
                onChange={(e) => setNewPackItem(e.target.value)}
              />
              <button type="submit" className="btn-sm-primary">Add</button>
            </form>

            <div className="packing-list">
              {trip.packingList?.length === 0 && <div className="empty-state-sm">No items yet. Start adding!</div>}
              {trip.packingList?.map((item) => (
                <div key={item._id} className={`pack-item ${item.packed ? "packed" : ""}`}>
                  <button className="pack-check" onClick={() => handleTogglePack(item._id, item.packed)}>
                    {item.packed ? "✓" : ""}
                  </button>
                  <span className="pack-label">{item.item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NOTES TAB */}
        {tab === "Notes" && (
          <div className="notes-tab">
            <div className="tab-header">
              <h2>Trip Notes</h2>
              <button className="btn-primary" onClick={handleSaveNotes} disabled={savingNotes}>
                {savingNotes ? "Saving..." : "Save Notes"}
              </button>
            </div>
            <textarea
              className="notes-textarea"
              placeholder="Add any notes, tips, reminders, or thoughts about this trip..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={20}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default TripDetail;