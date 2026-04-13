import { useForm } from 'react-hook-form';

import { useBooks } from '../context/BookContext';

const CATEGORIES = [
  { value: 'roman', label: '📖 Roman' },
  { value: 'bilim', label: '🔬 Bilim' },
  { value: 'tarih', label: '🏛️ Tarih' },
  { value: 'kisisel-gelisim', label: '🌱 Kişisel Gelişim' },
  { value: 'teknoloji', label: '💻 Teknoloji' },
  { value: 'diger', label: '📝 Diğer' },
];

const BookForm = () => {
  const { addBook } = useBooks();

  const {
    register, // inputları forma bağlar
    handleSubmit, // form submit handler
    reset, // formu sıfırlar
    formState: { errors, isSubmitting }, // hata ve submit durumu
  } = useForm({
    defaulValues: {
      title: '',
      author: '',
      category: 'roman',
    },
  });

  const onSubmit = (data) => {
    addBook(data);
    reset();
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-amber-100 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Yeni Kitap Ekle
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Kitap Adı */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Kitap Adı
          </label>
          <input
            {...register('title', {
              required: 'Kitap adı zorunludur',
              minLength: {
                value: 2,
                message: 'Kitap adı en az 2 karakter olmalıdır',
              },
            })}
            placeholder="Örn: Suç ve Ceza"
            className={`w-full px-4 py-2.5 border rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
              errors.title
                ? 'border-red-400 bg-red-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>

        {/* Yazar */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Yazar
          </label>
          <input
            {...register('author', {
              required: 'Yazar adı zorunludur',
            })}
            placeholder="Örn: Dostoyevski"
            className={`w-full px-4 py-2.5 border rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
              errors.author
                ? 'border-red-400 bg-red-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          />
          {errors.author && (
            <p className="mt-1 text-sm text-red-500">{errors.author.message}</p>
          )}
        </div>

        {/* Kategori */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Kategori
          </label>
          <select
            {...register('category')}
            className="w-full px-4 py-2.5 border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Butonu */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
        >
          + Kitap Ekle
        </button>
      </form>
    </div>
  );
};
export default BookForm;
