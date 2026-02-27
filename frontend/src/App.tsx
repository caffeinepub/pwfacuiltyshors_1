import { CartProvider } from './context/CartContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import NotesSection from './components/NotesSection';
import BatchesSection from './components/BatchesSection';
import CartSection from './components/CartSection';
import Footer from './components/Footer';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main>
          <Hero />
          <ProductsSection />
          <NotesSection />
          <BatchesSection />
          <CartSection />
        </main>
        <Footer />
      </div>
      <Toaster richColors position="top-right" />
    </CartProvider>
  );
}
