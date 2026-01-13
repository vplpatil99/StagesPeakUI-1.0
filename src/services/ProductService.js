import axios from 'axios';

// API base URL
const API_URL = 'http://10.208.183.20:5127/api/Product'; // Adjust the URL if needed

// Fetch all spare parts
export const getProducts = () => axios.get(API_URL);

// Fetch a single spare part by ID
export const getProductById = (id) => axios.get(`${API_URL}/${id}`);

// Create a new spare part
export const createProduct = (product) => axios.post(API_URL, product);

// Update an existing spare part by ID
export const updateProduct = (id, product) => axios.put(`${API_URL}/${id}`, product);

// Delete a spare part by ID
export const deleteProduct = (id) => axios.delete(`${API_URL}/${id}`);
