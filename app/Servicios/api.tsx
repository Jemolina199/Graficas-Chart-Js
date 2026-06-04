import axios from "axios";

const API_URL = 'http://localhost:5000';

export const getSumByProductType = async () => {
    const response = await axios.get(`${API_URL}/sum-by-producttype`);
    return response.data;
}

export const getAvgByCategoryCode = async () => {
    const response = await axios.get(`${API_URL}/avg-by-categorycode`);
    return response.data.data;
}

export const getMaxByPlannerCode = async () => {
    const response = await axios.get(`${API_URL}/max-by-plannercode`);
    return response.data.data;
}