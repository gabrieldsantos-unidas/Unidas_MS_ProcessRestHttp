import * as XLSX from 'xlsx';
import { RequestRow } from '../types';

const parseBrazilianDate = (dateStr: string): Date => {
  const parts = dateStr.trim().split(' ');
  const datePart = parts[0];
  const timePart = parts[1] || '00:00:00';

  const [day, month, year] = datePart.split('/').map(Number);
  const [hour, minute, second] = timePart.split(':').map(Number);

  return new Date(year, month - 1, day, hour, minute, second);
};

export const parseExcelFile = (file: File): Promise<RequestRow[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const requests: RequestRow[] = jsonData.map((row: any, index) => {
          const dataHoraStr = row['DATA/HORA'] || row['DATA'] || row['DATAHORA'];
          let dataHora: Date;

          if (typeof dataHoraStr === 'number') {
            const parsed = XLSX.SSF.parse_date_code(dataHoraStr);
            dataHora = new Date(parsed.y, parsed.m - 1, parsed.d, parsed.H || 0, parsed.M || 0, parsed.S || 0);
          } else if (typeof dataHoraStr === 'string') {
            if (dataHoraStr.includes('/')) {
              dataHora = parseBrazilianDate(dataHoraStr);
            } else {
              dataHora = new Date(dataHoraStr);
            }
          } else {
            dataHora = new Date();
          }

          let bodyStr = row['BODY'] || '';
          if (typeof bodyStr === 'object') {
            bodyStr = JSON.stringify(bodyStr);
          } else {
            bodyStr = String(bodyStr);
          }

          return {
            id: `${index}-${Date.now()}`,
            dataHora,
            url: String(row['URL'] || ''),
            metodo: (row['MÉTODO'] || row['METODO'] || 'GET').toString().toUpperCase(),
            body: bodyStr,
            token: String(row['Token'] || row['TOKEN'] || ''),
            status: 'pending',
          };
        });

        const sorted = requests.sort((a, b) => a.dataHora.getTime() - b.dataHora.getTime());
        resolve(sorted);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error('Erro ao ler o arquivo'));
    };

    reader.readAsBinaryString(file);
  });
};
