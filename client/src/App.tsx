import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BagDrawer } from './components/cart/BagDrawer';
import { WishlistDrawer } from './components/cart/WishlistDrawer';

import { SearchModal } from './components/common/SearchModal';
import { apiFetch } from './services/api';
import type { Banner, WebsiteSettings } from './types';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CollectionPage = lazy(() => import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage })));
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const StoryPage = lazy(() => import('./pages/StoryPage').then((m) => ({ default: m.StoryPage })));
const VisitUsPage = lazy(() => import('./pages/VisitUsPage').then((m) => ({ default: m.VisitUsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const {pathname}=useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const { data: settingsRes } = useQuery({
    queryKey: ['public-settings'],
    queryFn: () => apiFetch<{ success: boolean; data: WebsiteSettings; banners?: Banner[] }>('/settings'),
  });

  useEffect(()=>{
    const name = pathname.split('/').pop()?.replace(/-/g,' ');
    document.title = (name ? name.replace(/\b\w/g,x=>x.toUpperCase())+' | ' : '')+'Dada Perfume · Surat';
  },[pathname]);
  useEffect(()=>{
    let current: HTMLElement|null = null;
    let previous: HTMLElement|null = null;
    const observe = new MutationObserver(()=>{
      const panel = document.querySelector<HTMLElement>('[role=dialog]');
      if(panel===current) return;
      if(panel){
        if(!current) previous = document.activeElement as HTMLElement;
        if(!panel.contains(document.activeElement)) panel.querySelector<HTMLElement>('input, button')?.focus();
      } else previous?.focus({preventScroll:true});
      current=panel;
    });
    observe.observe(document.body,{childList:true,subtree:true});
    function handle(e:KeyboardEvent){
      if(!current) return;
      if(e.key==='Escape') current.querySelector<HTMLButtonElement>('button[aria-label^="Close"]')?.click();
      if(e.key!=='Tab') return;
      const list=Array.from(current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled),input')).filter(el=>el.offsetWidth);
      if(!list.length) return;
      if(document.activeElement===(e.shiftKey?list[0]:list.at(-1))){
        e.preventDefault();
        (e.shiftKey?list.at(-1):list[0])?.focus();
      }
    }
    document.addEventListener('keydown',handle);
    return ()=>{observe.disconnect();document.removeEventListener('keydown',handle)};
  },[]);
  const settings = settingsRes?.data;
  const banners = settingsRes?.banners;

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} whatsappNumber={settings?.whatsappNumber} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-screen bg-canvas flex items-center justify-center text-xs uppercase tracking-[0.25em] text-accent">
              DADA PERFUME
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage settings={settings} banners={banners} />} />
            <Route path="/collection" element={<CollectionPage settings={settings} />} />
            <Route path="/products/:slug" element={<ProductDetailPage key={pathname} settings={settings} />} />
            <Route path="/quiz" element={<QuizPage settings={settings} />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/visit-us" element={<VisitUsPage settings={settings} />} />
            <Route path="/contact" element={<ContactPage settings={settings} />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer settings={settings} />
      <BagDrawer whatsappNumber={settings?.whatsappNumber} />
      <WishlistDrawer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
