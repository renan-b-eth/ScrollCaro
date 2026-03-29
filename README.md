# ScrollCaro - MVP

Bot de WhatsApp que calcula o prejuízo financeiro da procrastinação.

## Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **WhatsApp**: Evolution API
- **Pagamentos**: Stripe
- **IA**: OpenAI GPT-4o-mini Vision
- **Banco**: SQLite

## Estrutura do Projeto

```
src/
├── frontend/          # Next.js Landing Page
│   ├── src/app/      # App Router pages
│   ├── src/components/
│   └── ...
└── backend/          # Express API
    ├── src/
    │   ├── routes/   # API routes
    │   ├── services/ # Business logic
    │   ├── db/       # Database layer
    │   └── types/    # TypeScript types
    └── ...
```

## Como Executar

### Pré-requisitos

- Node.js 20+
- npm ou yarn

### Backend

```bash
cd src/backend
cp .env.example .env
# Edite o .env com suas credenciais
npm run dev
```

### Frontend

```bash
cd src/frontend
cp .env.example .env.local
# Edite o .env.local com suas credenciais
npm run dev
```

## Variáveis de Ambiente

Consulte `.env.example` em ambos os diretórios.

## API Endpoints

- `POST /webhook/evolution` - Recebe mensagens do WhatsApp
- `POST /webhook/stripe` - Confirma pagamentos
- `GET /health` - Health check