'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import css from './NotesPage.module.css';
import { useDebouncedCallback } from 'use-debounce';
import { fetchNotes, FetchNotesResponse } from '@/lib/api/clientApi';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Link from 'next/link';
import { Note } from '@/types/note';

interface NotesPageProps {
  tag?: string;
}

function NotesPage({ tag }: NotesPageProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const onSearch = useDebouncedCallback(query => {
    setQuery(query);
    setPage(1);
  }, 1000);

  const { data } = useQuery<FetchNotesResponse>({
    queryKey: ['notes', query, page, tag],
    queryFn: () => fetchNotes(query, page, tag),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox query={query} onSearch={onSearch} />
        {totalPages > 1 && (
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        )}
        <Link className={css.button} href={`/notes/action/create`}>
          Create note +
        </Link>
      </header>

      {(data?.notes?.length ?? 0) > 0 && (
        <NoteList noteListArray={data?.notes as Note[]} />
      )}
    </div>
  );
}

export default NotesPage;
