# Processador de Requisições Excel

Aplicação web para processar requisições HTTP em massa a partir de arquivos Excel.

## Descrição

Esta aplicação permite carregar um arquivo Excel contendo requisições HTTP e processá-las de forma automática, com controle total sobre o modo de execução (todas, uma por vez, ou em lotes).

## Funcionalidades

- Upload de arquivos Excel (.xlsx, .xls)
- Ordenação automática por data/hora
- Três modos de processamento:
  - **Todas**: Processa todas as requisições sequencialmente
  - **Uma por vez**: Processa uma requisição e pausa
  - **Em Lote**: Processa em grupos configuráveis com delay entre lotes
- Controles de pausa e continuação
- Visualização em tempo real do status de cada requisição
- Suporte a Bearer Token para autenticação
- Processamento local (sem envio de dados para servidores externos)

## Formato do Arquivo Excel

O arquivo deve conter as seguintes colunas:

| Coluna     | Descrição                                    | Exemplo                      |
|------------|----------------------------------------------|------------------------------|
| DATA/HORA  | Data e hora da requisição                    | 19/01/2026 11:16:09          |
| URL        | Endpoint completo da API                     | https://api.exemplo.com/v1/  |
| MÉTODO     | Método HTTP                                  | POST, GET, PUT, DELETE       |
| BODY       | JSON do corpo (para POST, PUT, PATCH)        | {"campo":"valor"}            |
| Token      | Token de autenticação (Bearer Token)         | abc123xyz...                 |

## Tecnologias

- React 18
- TypeScript
- Vite
- Tailwind CSS
- xlsx (para leitura de arquivos Excel)
- Lucide React (ícones)

## Desenvolvimento

### Pré-requisitos

- Node.js 18+
- npm

### Instalação

```bash
npm install
```

### Executar localmente

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

## Deploy no GitHub Pages

### Configuração Inicial

1. Crie um repositório no GitHub com o nome: `Unidas_MS_ProcessRestHttp`

2. Inicialize o git e conecte ao repositório:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/Unidas_MS_ProcessRestHttp.git
git push -u origin main
```

### Deploy

Para fazer o deploy da aplicação no GitHub Pages:

```bash
npm run deploy
```

Este comando irá:
1. Criar um build de produção
2. Fazer deploy da pasta `dist` para o branch `gh-pages`

### Acessar a aplicação

Após o deploy, a aplicação estará disponível em:

```
https://SEU_USUARIO.github.io/Unidas_MS_ProcessRestHttp/
```

### Configurar GitHub Pages

Vá até as configurações do repositório no GitHub:
1. Acesse **Settings** > **Pages**
2. Em **Source**, selecione o branch `gh-pages`
3. Clique em **Save**

A aplicação estará disponível em alguns minutos.

## Segurança

- Todos os tokens são enviados como Bearer Token no header Authorization
- O processamento é feito localmente no navegador
- Nenhum dado é enviado para servidores externos (exceto as APIs configuradas no Excel)

## Licença

MIT
