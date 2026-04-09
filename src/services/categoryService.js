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

// GET
export const getCategories = async () => {
  const res = await API.get('/categories');
  return res.data;
};

// CREATE - Accept FormData directly
export const createCategory = async (formData) => {
  const res = await API.post('/categories', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

// UPDATE - Accept FormData directly
export const updateCategory = async (id, formData) => {
  const res = await API.put(`/categories/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

// DELETE
export const deleteCategory = async (id) => {
  const res = await API.delete(`/categories/${id}`);
  return res.data;
};
