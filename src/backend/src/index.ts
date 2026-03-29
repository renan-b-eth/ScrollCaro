import 'dotenv/config'
import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { evolutionRouter, stripeRouter } from './routes'
import { getDatabase } from './db'

const app = express()
const PORT = process.env.PORT || 3001

// Initialize database on startup
try {
  getDatabase()
  console.log('✅ Database initialized')
} catch (error) {
  console.error('❌ Failed to initialize database:', error)
  process.exit(1)
}

// CORS configuration for production
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}))

// Raw body parser for Stripe webhooks (must be before json parser)
app.use('/webhook/stripe', bodyParser.raw({
  type: 'application/json',
  verify: (req: Request, _res, buf: Buffer) => {
    (req as any).rawBody = buf
  },
}))

// JSON parser for all other routes
app.use(bodyParser.json({ limit: '10mb' }))
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }))

// Request logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`📨 ${req.method} ${req.path}`)
  next()
})

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'ScrollCaro API',
    version: '1.0.0',
  })
})

// API routes
app.use('/webhook', evolutionRouter)
app.use('/webhook', stripeRouter)

// Success page for Stripe
app.get('/success', (_req: Request, res: Response) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Pagamento Confirmado - ScrollCaro</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Inter', -apple-system, sans-serif;
            background: #0a0a0a;
            color: white;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }
          .container {
            text-align: center;
            max-width: 500px;
          }
          .icon { font-size: 64px; margin-bottom: 24px; }
          h1 { font-size: 32px; margin-bottom: 16px; color: #f97316; }
          p { color: #a3a3a3; line-height: 1.6; margin-bottom: 16px; }
          .spinner {
            width: 40px;
            height: 40px;
            border: 3px solid #262626;
            border-top-color: #f97316;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 24px auto;
          }
          @keyframes spin { to { transform: rotate(360deg); } }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">✅</div>
          <h1>Pagamento Confirmado!</h1>
          <p>Seu diagnóstico está sendo processado. Você receberá a análise no WhatsApp em instantes.</p>
          <div class="spinner"></div>
          <p>Não feche esta página. O resultado está a caminho! 🔥</p>
        </div>
      </body>
    </html>
  `)
})

// Cancel page for Stripe
app.get('/cancel', (_req: Request, res: Response) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Pagamento Cancelado - ScrollCaro</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Inter', -apple-system, sans-serif;
            background: #0a0a0a;
            color: white;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }
          .container {
            text-align: center;
            max-width: 500px;
          }
          .icon { font-size: 64px; margin-bottom: 24px; }
          h1 { font-size: 32px; margin-bottom: 16px; color: #ef4444; }
          p { color: #a3a3a3; line-height: 1.6; margin-bottom: 24px; }
          a {
            display: inline-block;
            padding: 12px 24px;
            background: #f97316;
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            transition: background 0.3s;
          }
          a:hover { background: #ea580c; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">😢</div>
          <h1>Pagamento Cancelado</h1>
          <p>Que pena! Você quase descobriu o quanto está perdendo.</p>
          <p>Sem o pagamento, não conseguimos processar sua análise.</p>
          <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}">Voltar ao site</a>
        </div>
      </body>
    </html>
  `)
})

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════╗
║                                                      ║
║   🔥 ScrollCaro API Server                           ║
║   Running on http://localhost:${PORT}                   ║
║                                                      ║
║   Endpoints:                                         ║
║   • GET  /health                                     ║
║   • POST /webhook/evolution                          ║
║   • POST /webhook/stripe                             ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
  `)
})

export default app