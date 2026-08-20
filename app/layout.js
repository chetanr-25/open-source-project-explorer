import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: 'Open Source Project Explorer',
  description: 'Browse, search, filter, and bookmark open-source repositories. A developer tool for finding your next contribution.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t border-border-app py-4 px-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <span className="font-mono text-[10px] text-text-secondary tracking-wider">OSPE // OPEN SOURCE PROJECT EXPLORER</span>
            <span className="font-mono text-[10px] text-text-secondary">v1.0.0</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
