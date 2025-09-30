import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ZoomInIcon } from 'lucide-react';
interface ImageGalleryProps {
  images: string[];
  productName: string;
}
export const ImageGallery = ({
  images,
  productName
}: ImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const nextImage = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex(prevIndex => prevIndex === 0 ? images.length - 1 : prevIndex - 1);
  };
  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };
  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };
  return <div className="space-y-4">
      {/* Main image */}
      <div className="relative overflow-hidden bg-neutral-100 aspect-square">
        <img src={images[currentIndex]} alt={`${productName} - Image ${currentIndex + 1}`} className={`object-cover w-full h-full transition-transform duration-300 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`} onClick={toggleZoom} />
        {/* Navigation arrows */}
        {images.length > 1 && <>
            <button onClick={prevImage} className="absolute left-4 p-2 transform -translate-y-1/2 bg-white rounded-full shadow-md top-1/2 hover:bg-neutral-100" aria-label="Previous image">
              <ChevronLeftIcon size={20} />
            </button>
            <button onClick={nextImage} className="absolute right-4 p-2 transform -translate-y-1/2 bg-white rounded-full shadow-md top-1/2 hover:bg-neutral-100" aria-label="Next image">
              <ChevronRightIcon size={20} />
            </button>
          </>}
        {/* Zoom icon */}
        <button onClick={toggleZoom} className="absolute p-2 bg-white rounded-full shadow-md top-4 right-4 hover:bg-neutral-100" aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}>
          <ZoomInIcon size={20} />
        </button>
      </div>
      {/* Thumbnails */}
      {images.length > 1 && <div className="flex space-x-4 overflow-x-auto">
          {images.map((image, index) => <button key={index} onClick={() => handleThumbnailClick(index)} className={`flex-shrink-0 w-20 h-20 border-2 ${index === currentIndex ? 'border-primary' : 'border-transparent'}`}>
              <img src={image} alt={`${productName} thumbnail ${index + 1}`} className="object-cover w-full h-full" />
            </button>)}
        </div>}
    </div>;
};