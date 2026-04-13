import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BookProvider } from './context/BookContext';
import Header from './components/Header';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import BookRecommendations from './components/BookRecommendations';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BookProvider>
        <div className="min-h-screen bg-amber-50/40">
          <Header />

          <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
            <BookForm />
            <BookRecommendations />
            <BookList />
          </main>

          {/* Toast bildirimleri */}
          <ToastContainer
            position="bottom-right"
            autoClose={2500}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="colored"
          />
        </div>
      </BookProvider>
    </QueryClientProvider>
  );
};

export default App;
