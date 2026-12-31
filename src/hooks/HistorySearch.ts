import { useState } from 'react';

const PAGE_SIZE = 10;

/** Search box and paging state shared by the log history pages. */
export const useHistorySearch = () => {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  return {
    page,
    setPage,
    searchInput,
    setSearchInput,
    submitSearch: () => {
      setPage(1);
      setSearch(searchInput.trim());
    },
    params: { page, pageSize: PAGE_SIZE, search: search || undefined },
  };
};

export type HistorySearch = ReturnType<typeof useHistorySearch>;
