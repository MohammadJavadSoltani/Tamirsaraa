import { useEffect, useState } from 'react';
import PageShell from './components/PageShell';
import HomePage from './pages/HomePage';
import RepairServicePage from './pages/RepairServicePage';
import { BrandPage, BrandsIndexPage } from './pages/BrandPage';
import { RegionPage, RegionsIndexPage } from './pages/RegionPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';

function getPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path === '/' ? path : `${path}/`;
}

function resolveRoute(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/brands/') return <BrandsIndexPage />;
  if (path.startsWith('/brands/')) return <BrandPage slug={path.split('/')[2]} />;
  if (path === '/locations/') return <RegionsIndexPage />;
  if (path.startsWith('/locations/tehran/')) return <RegionPage slug={path.split('/')[3]} />;
  if (path === '/locations/karaj/') return <RegionPage slug="karaj" />;
  if (path === '/blog/') return <BlogPage />;
  if (path.startsWith('/blog/')) return <BlogPostPage slug={path.split('/')[2]} />;
  if (path.startsWith('/repair/')) return <RepairServicePage slug={path.split('/')[2] ?? ''} />;
  if (path === '/contact/') return <ContactPage />;

  return (
    <section className="pt-40 pb-20 text-center">
      <h1 className="text-4xl font-black text-white mb-5">صفحه پیدا نشد</h1>
      <a href="/" className="text-teal-300 hover:underline">بازگشت به صفحه اصلی</a>
    </section>
  );
}

export default function App() {
  const [path, setPath] = useState(getPath());

  useEffect(() => {
    const handlePopState = () => setPath(getPath());

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 50);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [path]);

  return <PageShell>{resolveRoute(path)}</PageShell>;
}
