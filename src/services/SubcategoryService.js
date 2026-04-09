import axios from 'axios';

const API = axios.create({
  baseURL: 'https://startupnewsbackend.onrender.com/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// GET all events
export const getEvents = async () => {
  const res = await API.get('/event');
  return res.data;
};

// GET event by ID
export const getEventById = async (id) => {
  const res = await API.get(`/event/${id}`);
  return res.data;
};

// GET event by slug
export const getEventBySlug = async (slug) => {
  const res = await API.get(`/event/slug/${slug}`);
  return res.data;
};

// CREATE event with image upload
export const createEvent = async (formData) => {
  const res = await API.post('/event', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

// UPDATE event with image upload
export const updateEvent = async (id, formData) => {
  const res = await API.put(`/event/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

// DELETE event
export const deleteEvent = async (id) => {
  const res = await API.delete(`/event/${id}`);
  return res.data;
};
