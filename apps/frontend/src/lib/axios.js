import axios from "axios";

const instance = axios.create({
    // baseURL: 'https://jumtrackbackend.onrender.com',
    baseURL: 'http://localhost:3001',
    withCredentials: true,
});

export default instance;