import axios from 'axios';

const API = axios.create({
  baseURL: 'https://cpo.eeil.online/api/v1', // change later
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;