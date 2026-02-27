import { ShoppingCart, Trash2, CheckCircle, Loader2, Package, FileText, PlayCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCart, CartItemType } from '../context/CartContext';
import { usePurchaseItem } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { toast } from 'sonner';
import SectionHeader from './SectionHeader';

const typeIcons: Record<CartItemType, React.ElementType> = {
  product: Package,
  note: FileText,
  batch: PlayCircle,
};

const typeLabels: Record<CartItemType, string> = {
  product: 'Product',
  note: 'Note',
  batch: 'Batch',
};

const typeBadgeColors: Record<CartItemType, string> = {
  product: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  note: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  batch: 'bg-amber/15 text-amber border-amber/20',
};

export default function CartSection() {
  const { items, removeFromCart, clearCart, calculateTotal } = useCart();
  const { mutateAsync: purchaseItem, isPending } = usePurchaseItem();
  const { identity } = useInternetIdentity();

  const handleConfirmPurchase = async () => {
    if (items.length === 0) return;

    const userId = identity?.getPrincipal();
    if (!userId) {
      toast.error('Please log in to complete your purchase.');
      return;
    }

    try {
      for (const item of items) {
        await purchaseItem({
          userId,
          itemId: item.id,
          itemType: item.type,
          amount: item.price,
        });
      }
      clearCart();
      toast.success('Purchase confirmed! Thank you for your order.', {
        description: `${items.length} item(s) purchased successfully.`,
      });
    } catch {
      toast.error('Purchase failed. Please try again.');
    }
  };

  const total = calculateTotal();

  return (
    <section id="cart" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={ShoppingCart}
          badge="Your Cart"
          title="Review &"
          titleHighlight="Purchase"
          subtitle="Review your selected items and confirm your purchase to start learning."
        />

        <div className="max-w-3xl mx-auto">
          {items.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-2xl border border-border/50">
              <ShoppingCart className="h-20 w-20 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h3>
              <p className="text-muted-foreground mb-6">
                Browse our products, notes, and batches to add items to your cart.
              </p>
              <Button
                onClick={() => {
                  const el = document.querySelector('#products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-amber hover:bg-amber-hover text-navy font-semibold rounded-full px-8"
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm">
              {/* Cart Items */}
              <div className="divide-y divide-border/50">
                {items.map((item) => {
                  const Icon = typeIcons[item.type];
                  return (
                    <div
                      key={`${item.type}-${String(item.id)}`}
                      className="flex items-center gap-4 p-5 hover:bg-muted/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center shrink-0">
                        <Icon className="h-6 w-6 text-amber" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                        <span className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full border mt-1 ${typeBadgeColors[item.type]}`}>
                          {typeLabels[item.type]}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-lg font-bold text-amber">
                          ₹{Number(item.price).toLocaleString('en-IN')}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.type)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              <div className="p-5 bg-muted/20 border-t border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">
                    {items.length} item{items.length !== 1 ? 's' : ''}
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                <Separator className="mb-4" />
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xl font-bold text-foreground">Total</span>
                  <span className="text-3xl font-extrabold text-amber">
                    ₹{Number(total).toLocaleString('en-IN')}
                  </span>
                </div>

                {!identity && (
                  <div className="flex items-center gap-2 p-3 bg-amber/10 border border-amber/20 rounded-xl mb-4 text-sm text-amber">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>You need to be logged in to confirm your purchase.</span>
                  </div>
                )}

                <Button
                  onClick={handleConfirmPurchase}
                  disabled={isPending || !identity}
                  size="lg"
                  className="w-full bg-amber hover:bg-amber-hover text-navy font-bold rounded-xl text-base shadow-amber-glow transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Confirm Purchase
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
