import { act, useState } from 'react';
import { useBooks } from '../context/BookContext';

import BookCard from './BookCard';

const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'unread', label: 'Okunacak' },
  { key: 'read', label: 'Okunan' },
];
const BookList = () => {
  const { books, stats, toggleStatus, removeBook } = useBooks();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredBooks = books.filter((book) => {
    if (activeFilter === 'read') return book.status === 'read';
    if (activeFilter === 'unread') return book.status === 'unread';
    return true;
  });

  const getCount = (key) => {
    if (key === 'all') return stats.total;
    if (key === 'read') return stats.read;
    return stats.unread;
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              activeFilter === f.key
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-600 hover:bg-amber-50 border border-gray-200'
            }`}
          >
            {f.label} ({getCount(f.key)})
          </button>
        ))}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📚</p>
          <p className="text-lg font-medium">
            {activeFilter === 'all'
              ? 'Henüz kitap eklenmemiş'
              : `${activeFilter === 'read' ? 'Okunan' : 'Okunacak'} kitap yok`}
          </p>
          <p className="text-sm mt-1">
            Yukarıdaki formdan yeni kitap ekleyebilirsiniz
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onToggle={toggleStatus}
              onRemove={removeBook}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
