
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Curso de Ourives — Reis do Ouro',
  description: 'Curso profissional de ourivesaria do básico ao avançado com certificado e encaminhamento ao trabalho.',
  openGraph: {
    title: 'Curso de Ourives — Reis do Ouro',
    description: 'Curso profissional de ourivesaria com prática de bancada e certificado.',
    images: ['/og.jpg']
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='pt-br'>
      <body>{children}</body>
    </html>
  )
}
