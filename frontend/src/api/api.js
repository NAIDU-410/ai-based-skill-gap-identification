import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': import.meta.env.VITE_APP_API_KEY || ''
    },
});

export const resumeApi = {
    upload: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await apiClient.post('/resume/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    getRecommendations: async () => {
        const response = await apiClient.get('/recommendations/');
        return response.data;
    },
    analyzeGap: async (resumeId, jobId) => {
        const response = await apiClient.post('/gap/analyze', { resume_id: resumeId, job_id: jobId });
        return response.data;
    }
};

export default apiClient;
