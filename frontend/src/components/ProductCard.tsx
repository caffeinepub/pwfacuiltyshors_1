import { ShoppingCart, Tag, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../backend';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product.id, 'product');

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      type: 'product',
      price: product.price,
    });
  };

  return (
    <Card className="group flex flex-col overflow-hidden border-border/50 bg-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative h-48 bg-gradient-to-br from-navy/10 to-amber/10 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-amber/20 flex items-center justify-center">
            <Tag className="h-8 w-8 text-amber" />
          </div>
        </div>
        <Badge className="absolute top-3 left-3 bg-amber text-navy font-semibold border-0 text-xs">
          {product.category}
        </Badge>
      </div>

      <CardContent className="flex-1 p-5">
        <h3 className="font-bold text-foreground text-lg leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between gap-3">
        <div>
          <span className="text-2xl font-extrabold text-amber">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </span>
        </div>
        <Button
          onClick={handleAddToCart}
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
              Added
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
