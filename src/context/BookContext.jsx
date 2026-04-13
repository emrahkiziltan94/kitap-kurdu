import { createContext, useContext } from 'react';
import { toast } from 'react-toastify';
import useLocalStorage from '../hooks/useLocalStorage';

const BookContext = createContext();

export const useBooks = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBooks, BookProvider içinde kullanılmalıdır');
  }
  return context;
};

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useLocalStorage('kitap-books', []);

  const addBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: Date.now(),
      status: 'unread',
      createdAt: new Date().toLocaleDateString('tr-TR'),
    };
    setBooks((prev) => [newBook, ...prev]);
    toast.success(`"${bookData.title} listeye eklendi`);
  };

  const removeBook = (id) => {
    const book = books.find((b) => b.id === id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
    toast.error(`"${book.title}" listeden silindi`);
  };

  const toggleStatus = (id) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === id) {
          const newStatus = b.status === 'unread' ? 'read' : 'unread';
          toast.info(
            newStatus === 'read'
              ? `"${b.title}" okundu olarak işaretlendi`
              : `"${b.title}" tekrar okunacak olarak işaretlendi`
          );
          return { ...b, status: newStatus };
        }
      })
    );
  };

  const total = books.length;

  const readCount = books.filter((b) => b.status === 'read').length;

  const stats = { total, read: readCount, unread: total - readCount };

  const value = { books, stats, addBook, removeBook, toggleStatus };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};
