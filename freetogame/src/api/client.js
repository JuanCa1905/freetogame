/**
 * Custom fetch client with standardized error handling and AbortController support.
 */

const BASE_URL = '/api'; // Proxied to https://www.freetogame.com/api

export const apiClient = async (endpoint, options = {}) => {
  const { signal, params, ...customConfig } = options;
  
  // Build query string
  let queryStr = '';
  if (params) {
    // Filter out undefined/empty params
    const activeParams = Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v != null && v !== '')
    );
    if (Object.keys(activeParams).length) {
       queryStr = `?${new URLSearchParams(activeParams).toString()}`;
    }
  }

  const config = {
    method: 'GET',
    ...customConfig,
    headers: {
      'Accept': 'application/json',
      ...customConfig.headers,
    },
    signal,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}${queryStr}`, config);

    // If API returns an error status
    if (!response.ok) {
      // FreeToGame doesn't send specific structured error formats,
      // but usually sends a text/JSON message.
      const errorText = await response.text();
      let errorMsg = response.statusText;
      try {
        const parsed = JSON.parse(errorText);
        errorMsg = parsed.status_message || errorMsg;
      } catch (e) {
        if(errorText) errorMsg = errorText;
      }
      throw new Error(`Error ${response.status}: ${errorMsg}`);
    }

    return await response.json();
  } catch (error) {
    // If request was aborted intentionally
    if (error.name === 'AbortError') {
      console.log('Request aborted:', endpoint);
      throw error;
    }
    // Network or caught errors
    console.error('API Client Error:', error);
    throw new Error(error.message || 'Error de conexión. Inténtalo de nuevo.');
  }
};
