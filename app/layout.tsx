import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CARL Lab | University of New Hampshire',
  description: 'Cognitive Assistive Robotics Lab - Research in imitation learning, visuomotor control, and safe robot policies',
  keywords: 'robotics, imitation learning, visuomotor policy, robot control, assistive systems',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="bg-white text-gray-900 antialiased font-inter">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
