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

// GET all banners
export const getBanners = async () => {
  const res = await API.get('/banners');
  return res.data;
};

// CREATE banner with image (using FormData)
export const createBanner = async (formData) => {
  const res = await API.post('/banners', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

// UPDATE banner with image
export const updateBanner = async (id, formData) => {
  const res = await API.put(`/banners/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};
// TOGGLE banner status
export const toggleBannerStatus = async (id) => {
  const res = await API.patch(`/banners/${id}/toggle`);
  return res.data;
};

// DELETE banner
export const deleteBanner = async (id) => {
  const res = await API.delete(`/banners/${id}`);
  return res.data;
};
