import { FileText, BookOpen, CheckCircle, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Note } from '../backend';
import { useCart } from '../context/CartContext';

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(note.id, 'note');

  const handleBuyNow = () => {
    addToCart({
      id: note.id,
      name: note.title,
      type: 'note',
      price: note.price,
    });
    setTimeout(() => {
      const el = document.querySelector('#cart');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <Card className="group flex flex-col overflow-hidden border-border/50 bg-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Note Visual */}
      <div className="relative h-40 bg-gradient-to-br from-navy/5 to-amber/10 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-px bg-foreground my-4 mx-6" />
          ))}
        </div>
        <div className="relative w-20 h-24 bg-card rounded-lg shadow-md flex flex-col items-center justify-center border border-amber/30 group-hover:scale-105 transition-transform duration-300">
          <FileText className="h-8 w-8 text-amber mb-1" />
          <div className="w-10 h-1 bg-amber/30 rounded mb-1" />
          <div className="w-8 h-1 bg-amber/20 rounded" />
        </div>
        <Badge className="absolute top-3 right-3 bg-navy text-white border-0 text-xs font-medium">
          {note.subject}
        </Badge>
      </div>

      <CardContent className="flex-1 p-5">
        <div className="flex items-start gap-2 mb-2">
          <BookOpen className="h-4 w-4 text-amber mt-0.5 shrink-0" />
          <h3 className="font-bold text-foreground text-base leading-snug line-clamp-2">
            {note.title}
          </h3>
        </div>
        <p className="text-muted-foreground text-sm">
          Subject: <span className="font-medium text-foreground/80">{note.subject}</span>
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between gap-3">
        <div>
          <span className="text-2xl font-extrabold text-amber">
            ₹{Number(note.price).toLocaleString('en-IN')}
          </span>
        </div>
        <Button
          onClick={handleBuyNow}
          disabled={inCart}
          size="sm"
          className={`rounded-full font-semibold transition-all duration-200 ${
            inCart
              ? 'bg-green-600/20 text-green-400 border border-green-500/30 cursor-default'
              : 'bg-amber hover:bg-amber-hover text-navy shadow-sm hover:shadow-amber-glow'
          }`}
        >
          {inCart ? (
            <>
              <CheckCircle className="h-4 w-4 mr-1" />
              In Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-1" />
              Buy Now
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
