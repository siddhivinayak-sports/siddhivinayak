import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { ProductItem } from '@/data/products';
import { getBrandLogoContainerClass } from '@/data/brands';
import { useCart } from '@/context/CartContext';
import { formatInr } from './CartDrawer';

interface ProductCardProps {
  product: ProductItem;
  /** From the live catalog overlay. Out-of-stock stays visible, CTA disabled. */
  available?: boolean;
}

export default function ProductCard({ product, available = true }: ProductCardProps) {
  const { addItem, incrementItem, decrementItem, getItemQuantity } = useCart();
  const qty = getItemQuantity(product.id);

  return (
    <article className="group bg-cream-card rounded-2xl border border-teal-deep/10 p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-200 hover:border-teal-deep/25 hover:shadow-md">
      <div>
        {/* Clean Brand-Led Placeholder Stage */}
        <div className="h-28 sm:h-32 rounded-xl bg-cream border border-teal-deep/8 px-4 flex items-center justify-center mb-3.5">
          {product.brandLogoPath ? (
            <div
              className={`inline-flex items-center justify-center rounded-xl px-3 py-1.5 transition-transform duration-200 group-hover:scale-105 ${getBrandLogoContainerClass(
                product.brand
              )}`}
            >
              <img
                src={product.brandLogoPath}
                alt={`${product.brand} logo`}
                loading="lazy"
                width={120}
                height={44}
                className="max-h-10 sm:max-h-11 w-auto max-w-[115px] object-contain"
              />
            </div>
          ) : (
            <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-teal-deep text-center">
              {product.brand}
            </span>
          )}
        </div>

        {/* Product Name & Optional Variant */}
        <div className="space-y-1">
          <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-tight text-teal-deep leading-snug line-clamp-2 min-h-[2.5rem] sm:min-h-[2.8rem]">
            {product.name}
          </h3>
          {product.variant && (
            <p className="text-xs text-teal-deep/65 truncate">{product.variant}</p>
          )}
        </div>
      </div>

      {/* Price & Prominent Add-to-Cart */}
      <div className="mt-4 pt-3 border-t border-teal-deep/10 space-y-2.5">
        <div className="font-display text-xl sm:text-2xl font-bold text-teal-deep leading-none">
          {formatInr(product.price)}
        </div>

        {qty === 0 ? (
          available ? (
            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-cream-soft border border-teal-deep/15 text-teal-deep/60 text-xs font-bold uppercase tracking-[0.12em]">
              <span>Out of Stock</span>
            </span>
          )
        ) : (
          <div className="w-full inline-flex items-center justify-between rounded-full bg-teal-deep text-cream p-1">
            <button
              type="button"
              onClick={() => decrementItem(product.id)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-8 h-8 rounded-full hover:bg-eyellow hover:text-teal-deep flex items-center justify-center transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold text-eyellow">{qty} in cart</span>
            <button
              type="button"
              onClick={() => incrementItem(product.id)}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-8 h-8 rounded-full hover:bg-eyellow hover:text-teal-deep flex items-center justify-center transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
