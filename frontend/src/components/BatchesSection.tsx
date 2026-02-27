import { PlayCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import BatchCard from './BatchCard';
import { useGetAllBatches } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';

export default function BatchesSection() {
  const { data: batches, isLoading, isError } = useGetAllBatches();

  return (
    <section id="batches" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={PlayCircle}
          badge="Live Learning"
          title="Premium Paid"
          titleHighlight="Batches"
          subtitle="Join live, interactive batches led by India's top educators. Learn, practice, and excel together."
        />

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-border/50">
                <Skeleton className="h-48 w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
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
            <p className="text-muted-foreground">Failed to load batches. Please try again later.</p>
          </div>
        )}

        {!isLoading && !isError && batches && batches.length === 0 && (
          <div className="text-center py-16">
            <PlayCircle className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No batches available yet. Check back soon!</p>
          </div>
        )}

        {!isLoading && !isError && batches && batches.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {batches.map((batch) => (
              <BatchCard key={String(batch.id)} batch={batch} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
