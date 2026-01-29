import { useState, useRef } from 'react';
import { FileUpload } from './components/FileUpload';
import { ProcessingControls } from './components/ProcessingControls';
import { RequestsTable } from './components/RequestsTable';
import { HelpSection } from './components/HelpSection';
import { parseExcelFile } from './utils/excelParser';
import { executeRequest, delay } from './utils/requestProcessor';
import { RequestRow, ProcessingMode } from './types';
import { AlertCircle } from 'lucide-react';

function App() {
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [mode, setMode] = useState<ProcessingMode>('all');
  const [batchSize, setBatchSize] = useState(10);
  const [delayBetweenBatches, setDelayBetweenBatches] = useState(1000);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const shouldPauseRef = useRef(false);

  const handleFileSelect = async (file: File) => {
    try {
      setError(null);
      const parsedRequests = await parseExcelFile(file);
      setRequests(parsedRequests);
      setCurrentIndex(0);
    } catch (err) {
      setError('Erro ao processar o arquivo. Verifique se o formato está correto.');
      console.error(err);
    }
  };

  const updateRequest = (id: string, updates: Partial<RequestRow>) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, ...updates } : req))
    );
  };

  const processAll = async () => {
    setIsProcessing(true);
    setIsPaused(false);
    shouldPauseRef.current = false;

    for (let i = currentIndex; i < requests.length; i++) {
      if (shouldPauseRef.current) {
        setCurrentIndex(i);
        setIsPaused(true);
        setIsProcessing(false);
        return;
      }

      const request = requests[i];
      if (request.status === 'success') continue;

      updateRequest(request.id, { status: 'processing' });
      const result = await executeRequest(request);
      updateRequest(result.id, result);
      setCurrentIndex(i + 1);
    }

    setIsProcessing(false);
    setCurrentIndex(0);
  };

  const processSingle = async () => {
    setIsProcessing(true);
    setIsPaused(false);
    shouldPauseRef.current = false;

    const request = requests[currentIndex];
    if (!request) {
      setIsProcessing(false);
      setCurrentIndex(0);
      return;
    }

    updateRequest(request.id, { status: 'processing' });
    const result = await executeRequest(request);
    updateRequest(result.id, result);

    const nextIndex = currentIndex + 1;
    if (nextIndex >= requests.length) {
      setCurrentIndex(0);
      setIsProcessing(false);
    } else {
      setCurrentIndex(nextIndex);
      setIsPaused(true);
      setIsProcessing(false);
    }
  };

  const processBatch = async () => {
    setIsProcessing(true);
    setIsPaused(false);
    shouldPauseRef.current = false;

    let i = currentIndex;
    while (i < requests.length) {
      if (shouldPauseRef.current) {
        setCurrentIndex(i);
        setIsPaused(true);
        setIsProcessing(false);
        return;
      }

      const batchEnd = Math.min(i + batchSize, requests.length);
      const batch = requests.slice(i, batchEnd);

      const promises = batch.map(async (request) => {
        if (request.status === 'success') return;
        updateRequest(request.id, { status: 'processing' });
        const result = await executeRequest(request);
        updateRequest(result.id, result);
      });

      await Promise.all(promises);

      i = batchEnd;
      setCurrentIndex(i);

      if (i < requests.length && delayBetweenBatches > 0) {
        await delay(delayBetweenBatches);
      }
    }

    setIsProcessing(false);
    setCurrentIndex(0);
  };

  const handleStart = async () => {
    if (mode === 'all') {
      await processAll();
    } else if (mode === 'single') {
      await processSingle();
    } else if (mode === 'batch') {
      await processBatch();
    }
  };

  const handlePause = () => {
    shouldPauseRef.current = true;
  };

  const handleReset = () => {
    setRequests((prev) =>
      prev.map((req) => ({
        ...req,
        status: 'pending',
        statusCode: undefined,
        errorMessage: undefined,
        responseTime: undefined,
      }))
    );
    setCurrentIndex(0);
    setIsPaused(false);
  };

  const canStart = requests.length > 0 && (!isProcessing || isPaused);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Processador de Requisições Excel
          </h1>
          <p className="text-gray-600">
            Carregue um arquivo Excel com requisições HTTP e processe-as de forma automática
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-red-900">Erro</h3>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        <HelpSection />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <FileUpload onFileSelect={handleFileSelect} isProcessing={requests.length > 0} />
          </div>
          <div className="lg:col-span-2">
            <ProcessingControls
              mode={mode}
              onModeChange={setMode}
              batchSize={batchSize}
              onBatchSizeChange={setBatchSize}
              delayBetweenBatches={delayBetweenBatches}
              onDelayChange={setDelayBetweenBatches}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
              isProcessing={isProcessing}
              isPaused={isPaused}
              canStart={canStart}
            />
          </div>
        </div>

        {requests.length > 0 && <RequestsTable requests={requests} />}

        {requests.length === 0 && !error && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum arquivo carregado
              </h3>
              <p className="text-gray-600 text-sm">
                Carregue um arquivo Excel com as colunas: DATA/HORA, URL, MÉTODO, BODY, Token
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
