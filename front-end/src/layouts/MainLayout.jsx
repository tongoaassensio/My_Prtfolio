import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-100 pt-5 text-zinc-700 [font-family:'Poppins',sans-serif] dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 dark:text-zinc-100">
      <Navbar />
      <main className={`mx-auto w-[min(1160px,94vw)] ${isHome ? 'pt-2' : 'pt-5'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
