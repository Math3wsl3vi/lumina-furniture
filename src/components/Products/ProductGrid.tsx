import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../../data/products';
interface ProductGridProps {
  products: Product[];
}
export const ProductGrid = ({
  products
}: ProductGridProps) => {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>;
};