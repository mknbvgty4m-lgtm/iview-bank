import axios, { AxiosError, AxiosHeaders, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { getAuthorizationToken, getRequestId, isMockApiEnabled } from '../security/securityConfig';

const baseURL = import.meta.env.VITE_API_BASE_URL || '';

const axiosConfig: AxiosRequestConfig = {
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Request-ID': getRequestId(),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
  },
};

const axiosClient: AxiosInstance = axios.create(axiosConfig);

axiosClient.interceptors.request.use(
  (config) => {
    const token = getAuthorizationToken();
    const requestHeaders = new AxiosHeaders(config.headers as Record<string, string>);

    if (token) {
      requestHeaders.set('Authorization', `Bearer ${token}`);
    }

    requestHeaders.set('X-Request-ID', getRequestId());

    if (isMockApiEnabled()) {
      requestHeaders.set('X-Mock-Enabled', 'true');
    }

    config.headers = requestHeaders;
    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.error('API response error', {
        status: error.response.status,
        data: error.response.data,
      });
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
