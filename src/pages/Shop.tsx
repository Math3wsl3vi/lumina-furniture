import React, { useState } from 'react';
import { Layout } from '../components/Layout/Layout';
import { ProductGrid } from '../components/Products/ProductGrid';
import { FilterSidebar } from '../components/Products/FilterSidebar';
import { SlidersIcon, ChevronDownIcon } from 'lucide-react';
import { products } from '../data/products';
export const Shop = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState('featured');
  // This would be handled with proper filters in a real app
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortOption) {
      case 'price-low':
        return (a.salePrice || a.price) - (b.salePrice || b.price);
      case 'price-high':
        return (b.salePrice || b.price) - (a.salePrice || a.price);
      case 'newest':
        return a.new ? -1 : b.new ? 1 : 0;
      default:
        return a.featured ? -1 : b.featured ? 1 : 0;
    }
  });
  return <Layout>
      <div className="container py-8 md:py-12">
        <h1 className="mb-8 text-3xl font-medium md:text-4xl">Shop All</h1>
        {/* Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b">
          <button onClick={() => setIsFilterOpen(true)} className="flex items-center px-4 py-2 border lg:hidden border-neutral-300 hover:bg-neutral-100">
            <SlidersIcon size={16} className="mr-2" />
            Filters
          </button>
          <div className="flex items-center ml-auto">
            <span className="mr-2 text-sm text-neutral-600">Sort by:</span>
            <div className="relative">
              <select value={sortOption} onChange={e => setSortOption(e.target.value)} className="pl-4 pr-8 py-2 border appearance-none border-neutral-300 focus:outline-none focus:border-primary bg-white">
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDownIcon size={16} className="absolute transform -translate-y-1/2 right-2 top-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid products={sortedProducts} />
            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="inline-flex">
                <button className="px-4 py-2 border border-r-0 border-neutral-300 hover:bg-neutral-100">
                  Previous
                </button>
                <button className="px-4 py-2 text-white bg-primary hover:bg-primary-dark">
                  1
                </button>
                <button className="px-4 py-2 border border-neutral-300 hover:bg-neutral-100">
                  2
                </button>
                <button className="px-4 py-2 border border-neutral-300 hover:bg-neutral-100">
                  3
                </button>
                <button className="px-4 py-2 border border-l-0 border-neutral-300 hover:bg-neutral-100">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};