import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shyam Kishor Sah | AI/ML Engineer & Computer Engineering Student',
  description:
    'Portfolio of Shyam Kishor Sah, a passionate Computer Engineering student specializing in AI, Machine Learning, IoT, and full-stack development. Explore my projects, achievements, and certifications.',
  keywords: [
    'Shyam Kishor Sah',
    'AI Engineer',
    'Machine Learning',
    'Computer Engineering',
    'IoT Developer',
    'Nepal',
    'Portfolio',
    'TensorFlow',
    'PyTorch',
    'Next.js',
  ],
  authors: [{ name: 'Shyam Kishor Sah' }],
  openGraph: {
    title: 'Shyam Kishor Sah | AI/ML Engineer',
    description: 'Portfolio of Shyam Kishor Sah, specializing in AI, ML, IoT, and software development.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
