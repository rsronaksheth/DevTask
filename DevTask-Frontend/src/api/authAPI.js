import API from './api';

export const signupUser = async (userData) => {
    const response = await API.post('/auth/signup', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await API.post('/auth/login', credentials);
    return response.data;
};

export const getCurrentUser = async () => {
    const response = await API.get('/auth/me');
    return response.data;
};

export const logoutUser = async () => {
    const response = await API.post('/auth/logout');
    return response.data;
};