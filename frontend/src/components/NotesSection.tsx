import { FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import NoteCard from './NoteCard';
import { useGetAllNotes } from '../hooks/useQueries';
import SectionHeader from './SectionHeader';

export default function NotesSection() {
  const { data: notes, isLoading, isError } = useGetAllNotes();

  return (
    <section id="notes" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={FileText}
          badge="Study Materials"
          title="Premium Paid"
          titleHighlight="Notes"
          subtitle="Comprehensive, exam-focused notes crafted by top educators to help you master every topic."
        />

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-border/50">
                <Skeleton className="h-40 w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-7 w-20" />
                    <Skeleton className="h-9 w-24 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Failed to load notes. Please try again later.</p>
          </div>
        )}

        {!isLoading && !isError && notes && notes.length === 0 && (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No notes available yet. Check back soon!</p>
          </div>
        )}

        {!isLoading && !isError && notes && notes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {notes.map((note) => (
              <NoteCard key={String(note.id)} note={note} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
