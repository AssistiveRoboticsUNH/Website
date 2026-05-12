import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'CARL - Cognitive Assistive Robotics Lab',
  description: 'Designing innovative learning algorithms for robots in assistive applications at University of New Hampshire',
  keywords: 'robotics, imitation learning, visuomotor policies, UNH, assistive robotics',
  authors: [{ name: 'Sujosh Nag' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
