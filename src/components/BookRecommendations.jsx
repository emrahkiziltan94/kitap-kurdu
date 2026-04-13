import { useQuery } from '@tanstack/react-query';
import { useBooks } from '../context/BookContext';
import { fetchRecommendations } from '../api/bookApi';

const BookRecommendations = () => {
  const { addBook, books } = useBooks();

  const {
    data: recommendations,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['recommendations'],
    queryFn: fetchRecommendations,
    staleTime: 5 * 1000,
  });

  const isAlreadyAdded = (recTitle) => {
    return books.some((b) => b.title.toLowerCase() === recTitle.toLowerCase());
  };

  const handleAddToList = (rec) => {
    addBook({
      title: rec.title,
      author: rec.author,
      category: rec.category,
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Kitap Önerileri
        </h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex gap-4 items-center">
              <div className="h-12 w-12 bg-gray-200 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="bg-white rounded-2xl shadow-md border border-red-100 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Kitap Önerileri
        </h2>
        <p className="text-red-500">Hata: {error.message}</p>
        <button onClick={() => refetch()}>Tekrar Dene</button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Kitap Önerileri</h2>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50
                     hover:bg-blue-100 rounded-lg transition-colors cursor-pointer
                     disabled:opacity-50"
        >
          {isFetching ? 'Yükleniyor...' : 'Yeni Öneriler'}
        </button>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        Beğendiğin öneriyi listeye ekle!
      </p>

      <div className="space-y-3">
        {recommendations?.map((rec) => {
          const added = isAlreadyAdded(rec.title);
          return (
            <div
              key={rec.id}
              className="flex items-start gap-4 p-3 rounded-xl
                                          border border-gray-100 hover:border-blue-200
                                          transition-colors"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800">{rec.title}</h3>
                <p className="text-sm text-gray-500">{rec.author}</p>
                <p className="text-xs text-gray-400 mt-1">{rec.description}</p>
              </div>

              <button
                onClick={() => handleAddToList(rec)}
                disabled={added}
                className={`shrink-0 px-3 py-2 text-sm font-medium rounded-lg
                  transition-colors cursor-pointer ${
                    added
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-50 hover:bg-blue-100 text-blue-600'
                  }`}
              >
                {added ? 'Listede ✓' : '+ Ekle'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BookRecommendations;
