import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
});

// හැම Request එකකටම කලින් localStorage එකේ Token එකක් තියෙනවා නම් ඒක auto-attach කරනවා
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;