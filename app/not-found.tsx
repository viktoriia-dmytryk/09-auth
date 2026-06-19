import { Metadata } from 'next';
import css from '../components/Home/Home.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page does not exist. The requested URL is invalid or unavailable.',
  openGraph: {
    title: 'Page not found',
    description: 'This page does not exist. The requested URL is invalid or unavailable.',
    url: 'https://08-zustand-lac-tau.vercel.app/',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'NoteHub',
      },
    ],
  },
};

export default function NotFound() {
  return (
    <div className={css.container}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
}