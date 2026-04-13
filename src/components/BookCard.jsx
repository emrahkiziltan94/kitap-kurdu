const CATEGORY_LABELS = {
  roman: '📖 Roman',
  bilim: '🔬 Bilim',
  tarih: '🏛️ Tarih',
  'kisisel-gelisim': '🌱 Kişisel Gelişim',
  teknoloji: '💻 Teknoloji',
  diger: '📝 Diğer',
};

const BookCard = ({ book, onToggle, onRemove }) => {
  const isRead = book.status === 'read';

  return (
    <div
      className={`group relative bg-white rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md ${
        isRead ? 'border-green-200 bg-green-50/30' : 'border-gray-100'
      }`}
    >
      {/* Okundu rozeti */}
      {isRead && (
        <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
          ✓ Okundu
        </span>
      )}

      {/* Kategori etiketi */}
      <span className="inline-block text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded-full mb-3">
        {CATEGORY_LABELS[book.category] || book.category}
      </span>

      {/* Kitap bilgileri */}
      <h3
        className={`text-lg font-bold leading-snug ${
          isRead ? 'text-gray-400 line-through' : 'text-gray-800'
        }`}
      >
        {book.title}
      </h3>
      <p className="text-gray-500 mt-1">{book.author}</p>
      <p className="text-xs text-gray-400 mt-2">Eklenme: {book.createdAt}</p>

      {/* Aksiyonlar */}
      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
        <button
          onClick={() => onToggle(book.id)}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
            isRead
              ? 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              : 'bg-green-50 hover:bg-green-100 text-green-700'
          }`}
        >
          {isRead ? 'Okunmadı Yap' : '✓ Okudum'}
        </button>
        <button
          onClick={() => onRemove(book.id)}
          className="px-4 py-2 text-sm font-medium bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors cursor-pointer"
        >
          Sil
        </button>
      </div>
    </div>
  );
};

export default BookCard;
