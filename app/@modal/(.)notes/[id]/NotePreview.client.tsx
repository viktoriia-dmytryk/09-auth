'use client';
import css from './NotePreview.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api/clientApi';
import Modal from '@/components/Modal/Modal';
import { useRouter } from 'next/navigation';
import Loading from '@/app/loading';

interface Props {
  id: string;
}

export default function NotePreviewPage({ id }: Props) {
  const {
    data: note,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  const router = useRouter();

  return (
    <Modal>
      <div className={css.container}>
        <button
          className={css.backBtn}
          type="button"
          onClick={() => router.back()}
        >
          Close
        </button>
        {isError && <p>Something went wrong. Please try again.</p>}
        {isLoading && <Loading />}
        {note && (
          <div className={css.item}>
            <div className={css.header}>
              <h2>{note.title}</h2>
              <p className={css.tag}>{note.tag}</p>
            </div>
            <p className={css.content}>{note.content}</p>
            <p className={css.date}>{note.createdAt}</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
