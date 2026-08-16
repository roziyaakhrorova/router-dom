import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Translator from './pages/Translator';
import Dictionary from './pages/Dictionary';
import Games from './pages/Games';
import Pronunciation from './pages/Pronunciation';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import { useAuth } from './auth';

export default function App() {
  const { user } = useAuth();

  // App starts at the Google login screen until the user signs in.
  if (!user) return <Login />;

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Translator />} />
          <Route path="lugat" element={<Dictionary />} />
          <Route path="oyinlar" element={<Games />} />
          <Route path="talaffuz" element={<Pronunciation />} />
          <Route path="login" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
