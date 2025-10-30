import axios from "axios";

const API_BASE = "http://localhost:8080/api/bookings";

// Create a booking
export const createBooking = async (eventId, vendorId, advancePayment) => {
  const response = await axios.post(`${API_BASE}`, null, {
    params: { eventId, vendorId, advancePayment },
  });
  return response.data;
};

// Fetch bookings for an event
export const getBookingsByEvent = async (eventId) => {
  const response = await axios.get(`${API_BASE}/event/${eventId}`);
  return response.data;
};

// Fetch bookings for a vendor
export const getBookingsByVendor = async (vendorId) => {
  const response = await axios.get(`${API_BASE}/vendor/${vendorId}`);
  return response.data;
};
