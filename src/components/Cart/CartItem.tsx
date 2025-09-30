import React from 'react';
import { Link } from 'react-router-dom';
import { XIcon, MinusIcon, PlusIcon } from 'lucide-react';
import { Product } from '../../data/products';
import { useCart } from '../../contexts/CartContext';
interface CartItemProps {
  product: Product;
  quantity: number;
}
export const CartItem = ({
  product,
  quantity
}: CartItemProps) => {
  const {
    updateQuantity,
    removeItem
  } = useCart();
  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(product.id, newQuantity);
  };
  const incrementQuantity = () => {
    handleQuantityChange(quantity + 1);
  };
  const decrementQuantity = () => {
    if (quantity > 1) {
      handleQuantityChange(quantity - 1);
    }
  };
  const handleRemove = () => {
    removeItem(product.id);
  };
  const price = product.salePrice || product.price;
  const totalPrice = price * quantity;
  return <div className="flex py-6 border-b border-neutral-200">
      {/* Product image */}
      <div className="flex-shrink-0 w-24 h-24 overflow-hidden border border-neutral-200">
        <Link to={`/product/${product.id}`}>
          <img src={product.thumbnail} alt={product.name} className="object-cover w-full h-full" />
        </Link>
      </div>
      {/* Product details */}
      <div className="flex flex-col flex-1 ml-4">
        <div className="flex justify-between">
          <Link to={`/product/${product.id}`} className="font-medium hover:text-primary">
            {product.name}
          </Link>
          <button onClick={handleRemove} className="text-neutral-400 hover:text-neutral-700" aria-label="Remove item">
            <XIcon size={18} />
          </button>
        </div>
        <p className="mt-1 text-sm text-neutral-500">
          {product.materials[0]}
          {product.colors && product.colors.length > 0 && ` / ${product.colors[0]}`}
        </p>
        <div className="flex items-center justify-between mt-auto">
          {/* Quantity selector */}
          <div className="flex items-center border border-neutral-300">
            <button onClick={decrementQuantity} className="px-2 py-1 text-neutral-600 hover:bg-neutral-100" aria-label="Decrease quantity" disabled={quantity <= 1}>
              <MinusIcon size={14} />
            </button>
            <input type="number" value={quantity} onChange={e => handleQuantityChange(Math.max(1, parseInt(e.target.value) || 1))} className="w-10 py-1 text-center text-sm border-x border-neutral-300" min="1" />
            <button onClick={incrementQuantity} className="px-2 py-1 text-neutral-600 hover:bg-neutral-100" aria-label="Increase quantity">
              <PlusIcon size={14} />
            </button>
          </div>
          {/* Price */}
          <div className="text-right">
            <span className="font-medium">${totalPrice.toFixed(2)}</span>
            {quantity > 1 && <span className="block text-xs text-neutral-500">
                ${price.toFixed(2)} each
              </span>}
          </div>
        </div>
      </div>
    </div>;
};