import { RequestRow } from '../types';

const isBase64 = (str: string): boolean => {
  try {
    return btoa(atob(str)) === str;
  } catch {
    return false;
  }
};

export const executeRequest = async (request: RequestRow): Promise<RequestRow> => {
  const startTime = Date.now();

  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (request.token && request.token.trim()) {
      const token = request.token.trim();

      if (token.startsWith('Bearer ') || token.startsWith('Basic ')) {
        headers['Authorization'] = token;
      } else {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const options: RequestInit = {
      method: request.metodo,
      headers,
    };

    if (request.body && request.body.trim() && ['POST', 'PUT', 'PATCH'].includes(request.metodo)) {
      try {
        JSON.parse(request.body);
        options.body = request.body;
      } catch {
        options.body = request.body;
      }
    }

    const response = await fetch(request.url, options);
    const responseTime = Date.now() - startTime;

    let errorMessage: string | undefined;
    if (!response.ok) {
      try {
        const errorBody = await response.text();
        errorMessage = `HTTP ${response.status}: ${response.statusText}${errorBody ? ` - ${errorBody.substring(0, 100)}` : ''}`;
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
    }

    return {
      ...request,
      status: response.ok ? 'success' : 'error',
      statusCode: response.status,
      responseTime,
      errorMessage,
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    return {
      ...request,
      status: 'error',
      responseTime,
      errorMessage: error instanceof Error ? error.message : 'Erro desconhecido',
    };
  }
};

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
