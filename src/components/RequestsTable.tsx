import { CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';
import { RequestRow } from '../types';

interface RequestsTableProps {
  requests: RequestRow[];
}

export const RequestsTable = ({ requests }: RequestsTableProps) => {
  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'processing':
        return <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (request: RequestRow) => {
    switch (request.status) {
      case 'success':
        return `Sucesso (${request.statusCode})`;
      case 'error':
        return `Erro${request.statusCode ? ` (${request.statusCode})` : ''}`;
      case 'processing':
        return 'Processando...';
      default:
        return 'Pendente';
    }
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  const successCount = requests.filter((r) => r.status === 'success').length;
  const errorCount = requests.filter((r) => r.status === 'error').length;
  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Requisições</h2>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-600"></div>
            <span className="text-sm text-gray-600">Sucesso: {successCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
            <span className="text-sm text-gray-600">Erro: {errorCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-400"></div>
            <span className="text-sm text-gray-600">Pendente: {pendingCount}</span>
          </div>
          <div className="ml-auto">
            <span className="text-sm font-medium text-gray-700">
              Total: {requests.length}
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Data/Hora
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Método
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                URL
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tempo (ms)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Detalhes
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requests.map((request) => (
              <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(request.status)}
                    <span className="text-sm text-gray-900">{getStatusText(request)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {formatDateTime(request.dataHora)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${
                      request.metodo === 'GET'
                        ? 'bg-blue-100 text-blue-800'
                        : request.metodo === 'POST'
                        ? 'bg-green-100 text-green-800'
                        : request.metodo === 'PUT'
                        ? 'bg-yellow-100 text-yellow-800'
                        : request.metodo === 'DELETE'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {request.metodo}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 max-w-md truncate" title={request.url}>
                  {request.url}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {request.responseTime || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate" title={request.errorMessage}>
                  {request.errorMessage || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
