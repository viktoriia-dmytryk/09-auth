import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import NotesPage from './Notes.client';
import { fetchNotes } from '@/lib/api/serverApi';
import { Metadata } from 'next';

interface NotesProps {
  params: Promise<{ slug: string[] }>;
}
export const generateMetadata = async ({
  params,
}: NotesProps): Promise<Metadata> => {
  const { slug } = await params;
  const tagValue = slug[0] === 'all' ? undefined : slug[0];
  const title = `NoteHub | ${tagValue ?? 'All'}`;
  const description = `Page of ${tagValue ?? 'All'} notes category.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://08-zustand-lac-tau.vercel.app/notes/filter/${tagValue ?? 'all'}`,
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
};
export default async function Notes({ params }: NotesProps) {
  const { slug } = await params;
  const tagValue = slug[0] === 'all' ? undefined : slug[0];

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1, tagValue],
    queryFn: () => fetchNotes('', 1, tagValue),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesPage tag={tagValue} />
    </HydrationBoundary>
  );
}
