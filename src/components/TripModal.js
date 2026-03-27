import React, { useState, useEffect } from "react";

const INITIAL = {
  title: "", destination: "", country: "", description: "",
  startDate: "", endDate: "", totalBudget: "", currency: "USD",
  status: "planning", tags: "", isPublic: false, coverImage: "",
};

const TripModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(INITIAL);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        startDate: initialData.startDate ? initialData.startDate.slice(0, 10) : "",
        endDate: initialData.endDate ? initialData.endDate.slice(0, 10) : "",
        tags: Array.isArray(initialData.tags) ? initialData.tags.join(", ") : "",
      });
    } else {
      setForm(INITIAL);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      totalBudget: Number(form.totalBudget) || 0,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initialData ? "Edit Trip" : "Plan New Trip"}</h2>
          <button onClick={onClose} className="modal-close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>Trip Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Paris Getaway" required />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                {["planning", "upcoming", "ongoing", "completed", "cancelled"].map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Destination *</label>
              <input name="destination" value={form.destination} onChange={handleChange} placeholder="City / Region" required />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input name="country" value={form.country} onChange={handleChange} placeholder="Country" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>End Date *</label>
              <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Total Budget</label>
              <input type="number" name="totalBudget" value={form.totalBudget} onChange={handleChange} placeholder="0" min="0" />
            </div>
            <div className="form-group">
              <label>Currency</label>
              <select name="currency" value={form.currency} onChange={handleChange}>
                {["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Describe your trip..." />
          </div>

          <div className="form-group">
            <label>Cover Image URL</label>
            <input name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." />
          </div>

          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input name="tags" value={form.tags} onChange={handleChange} placeholder="beach, adventure, family" />
          </div>

          <div className="form-group form-checkbox">
            <input type="checkbox" name="isPublic" id="isPublic" checked={form.isPublic} onChange={handleChange} />
            <label htmlFor="isPublic">Make this trip public</label>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">Cancel</button>
            <button type="submit" className="btn-submit">{initialData ? "Update Trip" : "Create Trip"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TripModal;