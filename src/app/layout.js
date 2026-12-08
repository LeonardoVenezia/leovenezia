import './globals.css';
import { Arimo, Space_Mono } from 'next/font/google';

const arimo = Arimo({ subsets: ['latin'], weight: ["400", "700"], })
const mono = Space_Mono({ subsets: ['latin'], weight: ['400'], variable: '--font-mono' })

export const metadata = {
  title: 'Leonardo Venezia',
  description: 'Leonardo Venezia, frontend engineer based in Buenos Aires.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${arimo.className} ${mono.variable}`}>{children}</body>
    </html>
  )
}
