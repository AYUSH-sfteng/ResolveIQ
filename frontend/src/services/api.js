import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getComplaints = async (department, status) => {
  const params = {};
  if (department && department !== 'ALL') params.department = department;
  if (status && status !== 'ALL') params.status = status;
  
  const response = await api.get('/complaints', { params });
  return response.data;
};

export const getComplaintById = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

export const trackComplaint = async (trackingId) => {
  const response = await api.get(`/complaints/track/${encodeURIComponent(trackingId)}`);
  return response.data;
};

export const createComplaint = async (studentName, description) => {
  const response = await api.post('/complaints', { studentName, description });
  return response.data;
};

export const updateComplaintStatus = async (id, status) => {
  const response = await api.patch(`/complaints/${id}/status`, { status });
  return response.data;
};

export const getStats = async () => {
  const response = await api.get('/complaints/stats');
  return response.data;
};
