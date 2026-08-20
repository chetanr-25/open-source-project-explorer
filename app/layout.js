import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Open Source Project Explorer',
  description: 'Browse, search, and bookmark open-source projects.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100 min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
