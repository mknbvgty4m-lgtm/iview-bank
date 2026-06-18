export const getAuthorizationToken = (): string | null => {
  try {
    return typeof window !== 'undefined' && window.sessionStorage
      ? window.sessionStorage.getItem('iviewBankAuthToken')
      : null;
  } catch (e) {
    return null;
  }
};

export const getRequestId = (): string => {
  try {
    const hasSession = typeof sessionStorage !== 'undefined';
    const existingRequestId = hasSession ? sessionStorage.getItem('iviewBankRequestId') : null;
    if (existingRequestId) {
      return existingRequestId;
    }

    let requestId: string;
    if (typeof crypto !== 'undefined' && typeof (crypto as any).randomUUID === 'function') {
      requestId = (crypto as any).randomUUID();
    } else if (typeof crypto !== 'undefined' && typeof (crypto as any).getRandomValues === 'function') {
      // RFC4122 version 4 UUID fallback using getRandomValues
      requestId = ([1e7] as any + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c: any) => (
        (Number(c) ^ ((crypto as any).getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4))))
      ).toString(16));
    } else {
      // Last resort: random string
      requestId = `r-${Math.random().toString(36).slice(2, 10)}`;
    }

    if (hasSession) {
      try {
        sessionStorage.setItem('iviewBankRequestId', requestId);
      } catch (error) {
        // Ignore failures when sessionStorage is unavailable.
        console.warn('Unable to persist request ID', error);
      }
    }

    return requestId;
  } catch (e) {
    return `r-${Math.random().toString(36).slice(2, 10)}`;
  }
};

export const isMockApiEnabled = (): boolean => {
  const value = import.meta.env.VITE_ENABLE_MOCK_API;
  if (typeof value === 'string') {
    return value === 'true';
  }

  // Default to mock API in development when no explicit flag is provided.
  return import.meta.env.DEV;
};

export const getSessionTimeoutMs = (): number => {
  const value = Number(import.meta.env.VITE_SESSION_TIMEOUT || '900000');
  return Number.isNaN(value) ? 900000 : value;
};
