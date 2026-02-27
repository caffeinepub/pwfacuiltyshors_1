import { Clock, User, PlayCircle, CheckCircle, Zap } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Batch } from '../backend';
import { useCart } from '../context/CartContext';

interface BatchCardProps {
  batch: Batch;
}

export default function BatchCard({ batch }: BatchCardProps) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(batch.id, 'batch');

  const handleEnroll = () => {
    addToCart({
      id: batch.id,
      name: batch.title,
      type: 'batch',
      price: batch.price,
    });
    setTimeout(() => {
      const el = document.querySelector('#cart');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <Card className="group flex flex-col overflow-hidden border-border/50 bg-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-navy to-navy/70 overflow-hidden">
        {batch.thumbnail ? (
          <img
            src={batch.thumbnail}
            alt={batch.title}
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-amber/20 border-2 border-amber/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <PlayCircle className="h-9 w-9 text-amber" />
          </div>
        </div>
        <Badge className="absolute top-3 left-3 bg-amber text-navy font-bold border-0 text-xs">
          LIVE BATCH
        </Badge>
      </div>

      <CardContent className="flex-1 p-5">
        <h3 className="font-bold text-foreground text-lg leading-snug mb-3 line-clamp-2">
          {batch.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
          {batch.description}
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4 text-amber shrink-0" />
            <span className="font-medium text-foreground/80">{batch.instructor}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-amber shrink-0" />
            <span>{Number(batch.duration)} hours</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between gap-3 border-t border-border/30">
        <div>
          <span className="text-2xl font-extrabold text-amber">
            ₹{Number(batch.price).toLocaleString('en-IN')}
          </span>
        </div>
        <Button
          onClick={handleEnroll}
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
              Enrolled
            </>
          ) : (
            <>
              <Zap className="h-4 w-4 mr-1" />
              Enroll Now
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
