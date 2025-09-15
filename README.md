# API de Eventos - Node.js + TypeScript + Express

Uma API simples para gerenciamento de eventos desenvolvida com Node.js, TypeScript e Express.

## Requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## Instalação

```bash
# Instalar dependências
npm install
```

## Scripts Disponíveis

- `npm run build`: Compila o código TypeScript
- `npm start`: Inicia a aplicação em produção
- `npm run dev`: Inicia a aplicação em modo de desenvolvimento com hot reload

## Estrutura do Projeto

```
src/
├── controllers/   # Controladores da aplicação
├── models/        # Modelos e interfaces
├── routes/        # Rotas da API
└── server.ts      # Ponto de entrada da aplicação
```

## Endpoints da API

- `GET /api/events`: Lista todos os eventos
- `GET /api/events/:id`: Obtém um evento específico por ID
- `POST /api/events`: Cria um novo evento
- `PUT /api/events/:id`: Atualiza um evento existente
- `DELETE /api/events/:id`: Remove um evento

## Executando o Projeto

```bash
# Modo de desenvolvimento
npm run dev

# Modo de produção
npm run build
npm start
```

A API estará disponível em `http://localhost:3000`.

## Exemplo de Requisição para Criar um Evento

```json
POST /api/events
{
  "name": "Conferência de Tecnologia",
  "date": "2025-10-15",
  "location": "Centro de Convenções",
  "description": "Uma conferência sobre as últimas tendências em tecnologia"
}
```
