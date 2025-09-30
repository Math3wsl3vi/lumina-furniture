import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, HeartIcon } from 'lucide-react';
import { Product } from '../../data/products';
import { useCart } from '../../contexts/CartContext';
interface ProductCardProps {
  product: Product;
}
export const ProductCard = ({
  product
}: ProductCardProps) => {
  const {
    addItem
  } = useCart();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, 1);
  };
  return <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden bg-neutral-100 aspect-square">
        <img src={product.thumbnail} alt={product.name} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
        {/* Product badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.new && <span className="px-3 py-1 text-xs font-medium text-white bg-accent">
              New
            </span>}
          {product.salePrice && <span className="px-3 py-1 text-xs font-medium text-white bg-primary">
              Sale
            </span>}
        </div>
        {/* Quick actions */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between p-4 transition-opacity duration-300 bg-white bg-opacity-90 opacity-0 group-hover:opacity-100">
          <button onClick={handleAddToCart} className="flex items-center justify-center p-2 transition-colors rounded-full bg-primary hover:bg-primary-dark" aria-label="Add to cart">
            <ShoppingCartIcon size={18} className="text-white" />
          </button>
          <button className="flex items-center justify-center p-2 transition-colors bg-white rounded-full hover:bg-neutral-200" aria-label="Add to wishlist">
            <HeartIcon size={18} />
          </button>
        </div>
      </div>
      <div className="pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">{product.name}</h3>
          <div className="text-right">
            {product.salePrice ? <>
                <span className="mr-2 text-red-600">${product.salePrice}</span>
                <span className="text-sm line-through text-neutral-500">
                  ${product.price}
                </span>
              </> : <span>${product.price}</span>}
          </div>
        </div>
        <p className="mt-1 text-sm text-neutral-600">
          {product.shortDescription}
        </p>
      </div>
    </Link>;
};