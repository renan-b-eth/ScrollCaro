import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ScrollCaro - Descubra Quanto o TikTok Rouba do Seu Salário',
  description: 'O bot de WhatsApp que calcula o prejuízo financeiro da sua procrastinação. Descubra o quanto você perde rolando feed.',
  keywords: ['procrastinação', 'whatsapp', 'tiktok', 'finanças', 'roast', 'humor'],
  openGraph: {
    title: 'ScrollCaro - Descubra Quanto o TikTok Rouba do Seu Salário',
    description: 'O bot de WhatsApp que calcula o prejuízo financeiro da sua procrastinação.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}