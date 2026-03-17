import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.0.2.2:3000',
  headers: { 'Content-Type': 'application/json' },
});

export const getPlayers = () =>
  api.get('/players').then(r => r.data);

export const getPlayer = (id) =>
  api.get(`/players/${id}`).then(r => r.data);

export const createPlayer = (data) =>
  api.post('/players', data).then(r => r.data);

export const updatePlayer = (id, data) =>
  api.put(`/players/${id}`, data).then(r => r.data);

export const deletePlayer = (id) =>
  api.delete(`/players/${id}`);
