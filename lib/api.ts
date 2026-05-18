import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,        // ← Very Important for CORS + JWT
});

// Request Interceptor
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  console.log("🚀 API Request:", {
    fullURL: `${config.baseURL}${config.url}`,
    method: config.method,
    data: config.data,
  });

  return config;
});

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    console.log("✅ API Response:", response.data);
    return response;
  },

  (error) => {
    console.error("❌ FULL API ERROR:", error);
    console.error("❌ ERROR RESPONSE:", error.response);
    console.error("❌ ERROR DATA:", error.response?.data);

    // Handle 401 Unauthorized globally
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.dispatchEvent(new Event('authError'));
      // Optional: Redirect to login
      // window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;