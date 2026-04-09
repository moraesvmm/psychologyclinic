import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Psicologia Clínica | Espaço Acolhedor para Saúde Emocional",
  description: "Consultório de psicologia com atendimento humanizado, ético e profissional. Um espaço seguro para cuidar da sua saúde emocional.",
  keywords: "psicologia clínica, terapia, psicoterapia, saúde mental, bem-estar emocional",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
