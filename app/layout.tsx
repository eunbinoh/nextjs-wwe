import './globals.css'
import NavBar from '@/components/navBar'

export const metadata = {
  title: '중고거래',
  description: 'Next.js performance upgrade',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>
        <NavBar />
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}