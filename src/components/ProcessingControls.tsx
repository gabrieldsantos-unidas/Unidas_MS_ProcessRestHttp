import { Play, Pause, RotateCcw } from 'lucide-react';
import { ProcessingMode } from '../types';

interface ProcessingControlsProps {
  mode: ProcessingMode;
  onModeChange: (mode: ProcessingMode) => void;
  batchSize: number;
  onBatchSizeChange: (size: number) => void;
  delayBetweenBatches: number;
  onDelayChange: (delay: number) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  isProcessing: boolean;
  isPaused: boolean;
  canStart: boolean;
}

export const ProcessingControls = ({
  mode,
  onModeChange,
  batchSize,
  onBatchSizeChange,
  delayBetweenBatches,
  onDelayChange,
  onStart,
  onPause,
  onReset,
  isProcessing,
  isPaused,
  canStart,
}: ProcessingControlsProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Controles de Processamento</h2>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Modo de Processamento</label>
        <div className="flex gap-2">
          <button
            onClick={() => onModeChange('all')}
            disabled={isProcessing}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              mode === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Todas
          </button>
          <button
            onClick={() => onModeChange('single')}
            disabled={isProcessing}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              mode === 'single'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Uma por vez
          </button>
          <button
            onClick={() => onModeChange('batch')}
            disabled={isProcessing}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              mode === 'batch'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Em Lote
          </button>
        </div>
      </div>

      {mode === 'batch' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tamanho do Lote
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={batchSize}
              onChange={(e) => onBatchSizeChange(parseInt(e.target.value) || 10)}
              disabled={isProcessing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delay entre Lotes (ms)
            </label>
            <input
              type="number"
              min="0"
              max="10000"
              step="100"
              value={delayBetweenBatches}
              onChange={(e) => onDelayChange(parseInt(e.target.value) || 0)}
              disabled={isProcessing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
            />
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        {!isProcessing || isPaused ? (
          <button
            onClick={onStart}
            disabled={!canStart}
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5" />
            {isPaused ? 'Continuar' : 'Iniciar'}
          </button>
        ) : (
          <button
            onClick={onPause}
            className="flex-1 flex items-center justify-center gap-2 bg-yellow-600 text-white py-3 px-4 rounded-md font-medium hover:bg-yellow-700 transition-all"
          >
            <Pause className="w-5 h-5" />
            Pausar
          </button>
        )}
        <button
          onClick={onReset}
          disabled={isProcessing && !isPaused}
          className="flex items-center justify-center gap-2 bg-gray-600 text-white py-3 px-4 rounded-md font-medium hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-5 h-5" />
          Resetar
        </button>
      </div>
    </div>
  );
};
