import axios from 'axios';

const API = axios.create({
    baseURL: 'https://devtask-sepw.onrender.com',
    withCredentials: true
});

export default API;