import React, { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../Products/ProductCard';
export const BestsellerCarousel = () => {
  const bestsellers = products.filter(product => product.bestseller);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  // Update visible count based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(3);
      } else {
        setVisibleCount(4);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const nextSlide = () => {
    setCurrentIndex(prevIndex => prevIndex + visibleCount >= bestsellers.length ? 0 : prevIndex + 1);
  };
  const prevSlide = () => {
    setCurrentIndex(prevIndex => prevIndex === 0 ? Math.max(0, bestsellers.length - visibleCount) : prevIndex - 1);
  };
  return <section className="bg-neutral-100 section-padding">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-medium md:text-4xl">Bestsellers</h2>
          <div className="flex space-x-2">
            <button onClick={prevSlide} className="p-2 border rounded-full border-neutral-300 hover:bg-white" aria-label="Previous">
              <ChevronLeftIcon size={24} />
            </button>
            <button onClick={nextSlide} className="p-2 border rounded-full border-neutral-300 hover:bg-white" aria-label="Next">
              <ChevronRightIcon size={24} />
            </button>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out" style={{
          transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
          width: `${bestsellers.length / visibleCount * 100}%`
        }}>
            {bestsellers.map(product => <div key={product.id} className="px-2" style={{
            width: `${100 / bestsellers.length * visibleCount}%`
          }}>
                <ProductCard product={product} />
              </div>)}
          </div>
        </div>
      </div>
    </section>;
};