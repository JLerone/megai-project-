import './globals.css'
import Header from '@/components/Header' 

export const metadata = {
  title: 'МegaiLеgal',
  description: 'All here is legal :D',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="bg-gray-50 min-h-screen flex flex-col">
        {/* Здесь будет наша шапка на всех страницах */}
        <Header /> 
        
        {/* (page.js) */}
        <main className="grow">
          {children}
        </main>
      </body>
    </html>
  )
}