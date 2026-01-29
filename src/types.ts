export interface RequestRow {
  id: string;
  dataHora: Date;
  url: string;
  metodo: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body: string;
  token: string;
  status?: 'pending' | 'processing' | 'success' | 'error';
  statusCode?: number;
  errorMessage?: string;
  responseTime?: number;
}

export type ProcessingMode = 'all' | 'single' | 'batch';

export interface BatchConfig {
  size: number;
  delayBetweenBatches: number;
}
