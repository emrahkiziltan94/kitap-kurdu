import { useBooks } from '../context/BookContext';

const Header = () => {
  const { stats } = useBooks();

  return (
    <header className="bg-gradient-to-r from-amber-600 to-orange-700 text-white py-8 px-4 shadow-lg">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">📚 KitapKurdu</h1>
        <p className="mt-2 text-amber-100 text-lg">
          Okuma listenizi düzenleyin, hiçbir kitabı kaçırmayın.
        </p>

        <div className="flex gap-4 mt-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
            <span className="block text-2xl font-bold">{stats.total}</span>
            <span className="text-amber-100 text-sm">Toplam</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
            <span className="block text-2xl font-bold">{stats.unread}</span>
            <span className="text-amber-100 text-sm">Okunacak</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
            <span className="block text-2xl font-bold">{stats.read}</span>
            <span className="text-amber-100 text-sm">Okunan</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
