import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'China Travel Guide - Your Complete Guide to Visiting China',
  description: 'Everything you need to know before traveling to China: visa requirements, payment methods, SIM cards, transportation, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-red-600 text-white sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <a href="/" className="text-2xl font-bold">🇨🇳 China Travel Guide</a>
              <div className="hidden md:flex space-x-6">
                <a href="/visa" className="hover:text-red-200 transition-colors">Visa</a>
                <a href="/payment" className="hover:text-red-200 transition-colors">Payment</a>
                <a href="/connectivity" className="hover:text-red-200 transition-colors">SIM & WiFi</a>
                <a href="/transportation" className="hover:text-red-200 transition-colors">Transport</a>
                <a href="/faq" className="hover:text-red-200 transition-colors">FAQ</a>
              </div>
              <button className="md:hidden text-2xl">☰</button>
            </div>
          </nav>
        </header>
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-gray-900 text-gray-300 py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/visa" className="hover:text-white">Visa Information</a></li>
                  <li><a href="/payment" className="hover:text-white">Payment Guide</a></li>
                  <li><a href="/connectivity" className="hover:text-white">SIM & WiFi</a></li>
                  <li><a href="/transportation" className="hover:text-white">Transportation</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Visa Types</h3>
                <ul className="space-y-2">
                  <li><a href="/visa#tourist" className="hover:text-white">Tourist (L)</a></li>
                  <li><a href="/visa#business" className="hover:text-white">Business (M/F)</a></li>
                  <li><a href="/visa#transit" className="hover:text-white">Transit (G)</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Payment</h3>
                <ul className="space-y-2">
                  <li><a href="/payment#alipay" className="hover:text-white">Alipay</a></li>
                  <li><a href="/payment#wechat" className="hover:text-white">WeChat Pay</a></li>
                  <li><a href="/payment#cash" className="hover:text-white">Cash & Cards</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">About</h3>
                <p className="text-sm">Your complete guide to visiting China. Updated for 2024-2025.</p>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
              <p>© 2024 China Travel Guide. For informational purposes only.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}