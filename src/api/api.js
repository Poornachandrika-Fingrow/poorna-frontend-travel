import axios from "axios";

const API = axios.create({ 
  baseURL: "https://poorna-backend-travel.onrender.com/api",
  withCredentials: true
});

// Add token to requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Trip endpoints
export const getTrips = (params) => API.get("/trips", { params });
export const getTripStats = () => API.get("/trips/stats");
export const getTripById = (id) => API.get(`/trips/${id}`);
export const createTrip = (data) => API.post("/trips", data);
export const updateTrip = (id, data) => API.put(`/trips/${id}`, data);
export const deleteTrip = (id) => API.delete(`/trips/${id}`);

// Itinerary endpoints
export const addDay = (tripId, day) => API.post(`/itinerary/${tripId}/day`, day);
export const deleteDay = (tripId, dayId) => API.delete(`/itinerary/${tripId}/day/${dayId}`);
export const addActivity = (tripId, dayId, activity) => 
  API.post(`/itinerary/${tripId}/day/${dayId}/activity`, activity);
export const deleteActivity = (tripId, dayId, actId) => 
  API.delete(`/itinerary/${tripId}/day/${dayId}/activity/${actId}`);

// Budget endpoints
export const getBudget = (tripId) => API.get(`/budget/${tripId}`);
export const addBudgetItem = (tripId, item) => API.post(`/budget/${tripId}`, item);
export const updateBudgetItem = (tripId, itemId, data) => 
  API.put(`/budget/${tripId}/${itemId}`, data);
export const deleteBudgetItem = (tripId, itemId) => 
  API.delete(`/budget/${tripId}/${itemId}`);

// Packing endpoints
export const addPackingItem = (tripId, item) => 
  API.post(`/trips/${tripId}/packing`, { item });
export const togglePackingItem = (tripId, itemId, packed) => 
  API.put(`/trips/${tripId}/packing/${itemId}`, { packed });

export default API;