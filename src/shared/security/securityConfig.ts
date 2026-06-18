export const getAuthorizationToken = (): string | null => {
  return window.sessionStorage.getItem('iviewBankAuthToken');
};

export const getRequestId = (): string => {
  const existingRequestId = sessionStorage.getItem('iviewBankRequestId');
  if (existingRequestId) {
    return existingRequestId;
  }
  const requestId = crypto.randomUUID();
  sessionStorage.setItem('iviewBankRequestId', requestId);
  return requestId;
};

export const isMockApiEnabled = (): boolean => {
  return import.meta.env.VITE_ENABLE_MOCK_API === 'true';
};

export const getSessionTimeoutMs = (): number => {
  const value = Number(import.meta.env.VITE_SESSION_TIMEOUT || '900000');
  return Number.isNaN(value) ? 900000 : value;
};
