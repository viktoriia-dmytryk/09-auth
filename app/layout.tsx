import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';

import 'modern-normalize';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import AuthProvider from '@/components/AuthProvider/AuthProvider';

const fontRoboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin', 'cyrillic'],
  display: 'auto',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'NoteHub',
  description: 'Task planning app. Created by Viktoriia Dmytryk',
  openGraph: {
    title: 'NoteHub',
    description: 'Task planning app. Created by Viktoriia Dmytryk',
    url: 'https://08-zustand-lac-tau.vercel.app/',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'NoteHub logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontRoboto.variable} `}>
      <body>
        <TanStackProvider>
          <AuthProvider>
            <Header />
            <main>
              <div className='wrappers'>
                {children}
                {modal}
              </div>
            </main>
            <Footer />
          </AuthProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
