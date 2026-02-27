import { Package } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import ProductCard from './ProductCard';
import { useGetAllProducts } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';

export default function ProductsSection() {
  const { data: products, isLoading, isError } = useGetAllProducts();

  return (
    <section id="products" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={Package}
          badge="Our Products"
          title="Premium Study"
          titleHighlight="Products"
          subtitle="Handpicked study materials and resources to supercharge your preparation journey."
        />

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-border/50">
                <Skeleton className="h-48 w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-7 w-20" />
                    <Skeleton className="h-9 w-28 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Failed to load products. Please try again later.</p>
          </div>
        )}

        {!isLoading && !isError && products && products.length === 0 && (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No products available yet. Check back soon!</p>
          </div>
        )}

        {!isLoading && !isError && products && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={String(product.id)} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
