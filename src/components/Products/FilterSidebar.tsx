import React from 'react';
import { XIcon } from 'lucide-react';
interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
export const FilterSidebar = ({
  isOpen,
  onClose
}: FilterSidebarProps) => {
  const categories = [{
    id: 'chairs',
    name: 'Chairs & Seating'
  }, {
    id: 'tables',
    name: 'Tables'
  }, {
    id: 'sofas',
    name: 'Sofas & Lounges'
  }, {
    id: 'beds',
    name: 'Beds'
  }, {
    id: 'storage',
    name: 'Storage'
  }, {
    id: 'lighting',
    name: 'Lighting'
  }, {
    id: 'decor',
    name: 'Decor'
  }];
  const collections = [{
    id: 'living-room',
    name: 'Living Room'
  }, {
    id: 'bedroom',
    name: 'Bedroom'
  }, {
    id: 'office',
    name: 'Office'
  }, {
    id: 'dining',
    name: 'Dining'
  }, {
    id: 'outdoor',
    name: 'Outdoor'
  }];
  const materials = [{
    id: 'wood',
    name: 'Wood'
  }, {
    id: 'fabric',
    name: 'Fabric'
  }, {
    id: 'leather',
    name: 'Leather'
  }, {
    id: 'metal',
    name: 'Metal'
  }, {
    id: 'glass',
    name: 'Glass'
  }, {
    id: 'marble',
    name: 'Marble'
  }];
  const priceRanges = [{
    id: '0-199',
    name: 'Under $200'
  }, {
    id: '200-499',
    name: '$200 - $499'
  }, {
    id: '500-999',
    name: '$500 - $999'
  }, {
    id: '1000+',
    name: '$1000+'
  }];
  return <aside className={`fixed inset-y-0 left-0 z-50 w-80 max-w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:w-64 lg:shadow-none`}>
      <div className="flex items-center justify-between p-4 border-b lg:hidden">
        <h2 className="text-lg font-medium">Filters</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-100" aria-label="Close filters">
          <XIcon size={20} />
        </button>
      </div>
      <div className="p-6 overflow-y-auto" style={{
      maxHeight: 'calc(100vh - 60px)'
    }}>
        {/* Categories */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium">Category</h3>
          <div className="space-y-2">
            {categories.map(category => <label key={category.id} className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>{category.name}</span>
              </label>)}
          </div>
        </div>
        {/* Collections */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium">Collection</h3>
          <div className="space-y-2">
            {collections.map(collection => <label key={collection.id} className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>{collection.name}</span>
              </label>)}
          </div>
        </div>
        {/* Price Range */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium">Price</h3>
          <div className="space-y-2">
            {priceRanges.map(range => <label key={range.id} className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>{range.name}</span>
              </label>)}
          </div>
        </div>
        {/* Materials */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium">Material</h3>
          <div className="space-y-2">
            {materials.map(material => <label key={material.id} className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>{material.name}</span>
              </label>)}
          </div>
        </div>
        {/* Availability */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium">Availability</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span>In Stock</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span>Out of Stock</span>
            </label>
          </div>
        </div>
        {/* Apply Filters Button (Mobile Only) */}
        <div className="pt-4 mt-6 border-t lg:hidden">
          <button onClick={onClose} className="w-full btn-primary">
            Apply Filters
          </button>
        </div>
      </div>
    </aside>;
};