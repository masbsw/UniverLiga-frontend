import axios from 'axios';

const API_BASE_URL = 'https://otziv.mysubscription.digital';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const feedbackAPI = {
  // Баланс по сотрудникам
  getPersonBalance(params) {
    return apiClient.get('/api/v1/reports/charts/positivity-by-person', { params });
  },

  // Частотность подкатегорий
  getSubcategoryFrequency(params) {
    return apiClient.get('/api/v1/reports/charts/subcategory-frequency', { params });
  },

  // Композитный дашборд
  getDashboard(params) {
    return apiClient.get('/api/v1/reports/dashboard', { params });
  },

  // Топ инсайты
  getTopInsights(params) {
    return apiClient.get('/api/v1/reports/insights/top-subcategories', { params });
  },

  // Экспорт данных
  exportReport(params) {
    return apiClient.get('/api/v1/reports/export', { 
      params,
      responseType: 'blob'
    });
  }
};