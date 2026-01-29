import { useState } from 'react';
import { ChevronDown, ChevronUp, FileSpreadsheet, Info } from 'lucide-react';

export const HelpSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Info className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Como usar esta aplicação?
          </h2>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 border-t border-gray-200">
          <div className="space-y-6">
            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                Formato do Arquivo Excel
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                O arquivo Excel deve conter as seguintes colunas (exatamente com esses nomes):
              </p>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Coluna</th>
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Descrição</th>
                      <th className="text-left py-2 px-3 font-semibold text-gray-900">Exemplo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="py-2 px-3 font-mono text-blue-700">DATA/HORA</td>
                      <td className="py-2 px-3 text-gray-700">Data e hora da requisição</td>
                      <td className="py-2 px-3 font-mono text-xs text-gray-600">19/01/2026 11:16:09</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono text-blue-700">URL</td>
                      <td className="py-2 px-3 text-gray-700">Endpoint completo da API</td>
                      <td className="py-2 px-3 font-mono text-xs text-gray-600 break-all">
                        https://api.exemplo.com/v1/endpoint
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono text-blue-700">MÉTODO</td>
                      <td className="py-2 px-3 text-gray-700">Método HTTP</td>
                      <td className="py-2 px-3 font-mono text-xs text-gray-600">POST, GET, PUT, DELETE</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono text-blue-700">BODY</td>
                      <td className="py-2 px-3 text-gray-700">
                        JSON do corpo da requisição (apenas para POST, PUT, PATCH)
                      </td>
                      <td className="py-2 px-3 font-mono text-xs text-gray-600">
                        {`{"campo":"valor"}`}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono text-blue-700">Token</td>
                      <td className="py-2 px-3 text-gray-700">Token de autenticação (Bearer Token)</td>
                      <td className="py-2 px-3 font-mono text-xs text-gray-600">abc123xyz...</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-2">Exemplo de Arquivo</h3>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 overflow-x-auto">
                <pre className="text-xs font-mono text-gray-800 whitespace-pre">
{`DATA/HORA            URL                                    MÉTODO  BODY                      Token
19/01/2026 11:16:09  https://api.exemplo.com/v1/produtos   POST    {"nome":"Produto A"}      abc123...
19/01/2026 11:17:15  https://api.exemplo.com/v1/produtos   POST    {"nome":"Produto B"}      abc123...
19/01/2026 11:18:20  https://api.exemplo.com/v1/produtos/1 GET                               abc123...`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-2">Como Funciona</h3>
              <ol className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600 flex-shrink-0">1.</span>
                  <span>Carregue um arquivo Excel (.xlsx ou .xls) com as colunas mencionadas acima</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600 flex-shrink-0">2.</span>
                  <span>As requisições serão automaticamente ordenadas por data/hora (mais antiga primeiro)</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600 flex-shrink-0">3.</span>
                  <span>Escolha o modo de processamento:</span>
                </li>
                <ul className="ml-6 space-y-1 text-sm text-gray-600 list-disc">
                  <li><strong>Todas:</strong> Processa todas as requisições sequencialmente</li>
                  <li><strong>Uma por vez:</strong> Processa uma requisição e pausa (clique para continuar)</li>
                  <li>
                    <strong>Em Lote:</strong> Processa em grupos configuráveis (ex: 10 em 10) com delay entre lotes
                  </li>
                </ul>
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600 flex-shrink-0">4.</span>
                  <span>Clique em "Iniciar" para começar o processamento</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-blue-600 flex-shrink-0">5.</span>
                  <span>
                    Acompanhe o progresso na tabela abaixo, onde cada requisição mostra seu status (Sucesso/Erro),
                    código HTTP e tempo de resposta
                  </span>
                </li>
              </ol>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-md font-semibold text-blue-900 mb-2">Observações Importantes</h3>
              <ul className="space-y-1 text-sm text-blue-800 list-disc ml-4">
                <li>Todos os tokens são enviados como <strong>Bearer Token</strong> no header Authorization</li>
                <li>O processamento é feito localmente no seu navegador (sem envio de dados para servidores externos)</li>
                <li>Você pode pausar e continuar o processamento a qualquer momento</li>
                <li>Requisições que já tiveram sucesso são ignoradas em novos processamentos</li>
                <li>Use o botão "Resetar" para limpar os status e reprocessar todas as requisições</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
