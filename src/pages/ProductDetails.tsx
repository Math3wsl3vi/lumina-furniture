import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { ImageGallery } from '../components/Products/ImageGallery';
import { ReviewStars } from '../components/Products/ReviewStars';
import { ProductCard } from '../components/Products/ProductCard';
import { CheckIcon, MinusIcon, PlusIcon, TruckIcon, ShieldIcon } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
export const ProductDetails = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const {
    addItem
  } = useCart();
  // Find the product
  const product = products.find(p => p.id === id);
  // Find related products (same category or collection)
  const relatedProducts = products.filter(p => p.id !== id && (p.category === product?.category || p.collection === product?.collection)).slice(0, 4);
  if (!product) {
    return <Layout>
        <div className="container py-16 text-center">
          <h1 className="mb-4 text-2xl font-medium">Product Not Found</h1>
          <p className="mb-8">
            The product you are looking for doesn't exist or has been removed.
          </p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </Layout>;
  }
  const incrementQuantity = () => {
    setQuantity(q => q + 1);
  };
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };
  const handleAddToCart = () => {
    addItem(product, quantity);
  };
  return <Layout>
      <div className="container py-8 md:py-12">
        {/* Breadcrumbs */}
        <div className="mb-8 text-sm text-neutral-600">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-primary">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link to={`/shop/${product.collection}`} className="hover:text-primary">
            {product.collection.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900">{product.name}</span>
        </div>
        {/* Product details */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Product images */}
          <div>
            <ImageGallery images={product.images} productName={product.name} />
          </div>
          {/* Product info */}
          <div>
            <h1 className="mb-2 text-3xl font-medium">{product.name}</h1>
            <div className="mb-4">
              <ReviewStars rating={product.rating} reviews={product.reviews} />
            </div>
            <div className="mb-6">
              {product.salePrice ? <div className="flex items-center">
                  <span className="mr-3 text-2xl font-medium text-red-600">
                    ${product.salePrice}
                  </span>
                  <span className="text-xl line-through text-neutral-500">
                    ${product.price}
                  </span>
                  <span className="ml-3 px-2 py-1 text-xs font-medium text-white bg-red-600">
                    Save ${(product.price - product.salePrice).toFixed(2)}
                  </span>
                </div> : <span className="text-2xl font-medium">${product.price}</span>}
            </div>
            <div className="mb-6">
              <p className="text-neutral-600">{product.description}</p>
            </div>
            {/* Availability */}
            <div className="flex items-center mb-6">
              <span className="mr-2 font-medium">Availability:</span>
              {product.inStock ? <span className="flex items-center text-green-600">
                  <CheckIcon size={16} className="mr-1" />
                  In Stock
                </span> : <span className="text-red-600">Out of Stock</span>}
            </div>
            {/* Dimensions */}
            <div className="mb-6">
              <span className="block mb-2 font-medium">Dimensions:</span>
              <div className="flex space-x-4 text-neutral-600">
                <div>
                  <span className="block text-sm">Width</span>
                  <span>{product.dimensions.width} cm</span>
                </div>
                <div>
                  <span className="block text-sm">Height</span>
                  <span>{product.dimensions.height} cm</span>
                </div>
                <div>
                  <span className="block text-sm">Depth</span>
                  <span>{product.dimensions.depth} cm</span>
                </div>
              </div>
            </div>
            {/* Materials */}
            <div className="mb-6">
              <span className="block mb-2 font-medium">Materials:</span>
              <div className="flex flex-wrap gap-2">
                {product.materials.map((material, index) => <span key={index} className="px-3 py-1 text-sm bg-neutral-100">
                    {material}
                  </span>)}
              </div>
            </div>
            {/* Colors */}
            {product.colors.length > 0 && <div className="mb-6">
                <span className="block mb-2 font-medium">Colors:</span>
                <div className="flex space-x-3">
                  {product.colors.map((color, index) => <button key={index} className="px-4 py-2 text-sm border border-neutral-300 hover:border-primary">
                      {color}
                    </button>)}
                </div>
              </div>}
            {/* Quantity & Add to cart */}
            <div className="flex items-center mb-8 space-x-4">
              <div className="flex items-center border border-neutral-300">
                <button onClick={decrementQuantity} className="px-3 py-2 text-neutral-600 hover:bg-neutral-100" aria-label="Decrease quantity" disabled={quantity <= 1}>
                  <MinusIcon size={16} />
                </button>
                <input type="number" value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} className="w-12 py-2 text-center border-x border-neutral-300" min="1" />
                <button onClick={incrementQuantity} className="px-3 py-2 text-neutral-600 hover:bg-neutral-100" aria-label="Increase quantity">
                  <PlusIcon size={16} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 btn-primary" disabled={!product.inStock}>
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
            {/* Shipping & Returns */}
            <div className="p-4 space-y-3 border border-neutral-200 bg-neutral-50">
              <div className="flex">
                <TruckIcon size={20} className="mr-2 text-primary" />
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex">
                <ShieldIcon size={20} className="mr-2 text-primary" />
                <span>30-day return policy</span>
              </div>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-neutral-200">
            <button onClick={() => setActiveTab('description')} className={`px-6 py-3 text-sm font-medium ${activeTab === 'description' ? 'border-b-2 border-primary text-primary' : 'text-neutral-600 hover:text-primary'}`}>
              Description
            </button>
            <button onClick={() => setActiveTab('details')} className={`px-6 py-3 text-sm font-medium ${activeTab === 'details' ? 'border-b-2 border-primary text-primary' : 'text-neutral-600 hover:text-primary'}`}>
              Additional Details
            </button>
            <button onClick={() => setActiveTab('reviews')} className={`px-6 py-3 text-sm font-medium ${activeTab === 'reviews' ? 'border-b-2 border-primary text-primary' : 'text-neutral-600 hover:text-primary'}`}>
              Reviews ({product.reviews})
            </button>
          </div>
          <div className="py-8">
            {activeTab === 'description' && <div>
                <p className="mb-4">{product.description}</p>
                <p>
                  Our furniture is crafted with the highest quality materials
                  and attention to detail. Each piece is designed to be both
                  beautiful and functional, enhancing your living space for
                  years to come.
                </p>
              </div>}
            {activeTab === 'details' && <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-lg font-medium">Materials</h3>
                  <ul className="list-disc list-inside">
                    {product.materials.map((material, index) => <li key={index}>{material}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-medium">Dimensions</h3>
                  <ul className="list-disc list-inside">
                    <li>Width: {product.dimensions.width} cm</li>
                    <li>Height: {product.dimensions.height} cm</li>
                    <li>Depth: {product.dimensions.depth} cm</li>
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-medium">
                    Care Instructions
                  </h3>
                  <p>
                    Clean with a soft, dry cloth. Avoid using harsh chemicals or
                    abrasive cleaners. For wood surfaces, use a wood-specific
                    cleaner and polish periodically to maintain finish.
                  </p>
                </div>
              </div>}
            {activeTab === 'reviews' && <div>
                <div className="flex items-center mb-6">
                  <div className="mr-4">
                    <span className="block text-3xl font-medium">
                      {product.rating}
                    </span>
                    <ReviewStars rating={product.rating} showCount={false} />
                  </div>
                  <div>
                    <span className="block text-sm text-neutral-600">
                      Based on {product.reviews} reviews
                    </span>
                  </div>
                </div>
                <div className="mb-8">
                  <button className="btn-primary">Write a Review</button>
                </div>
                <div className="space-y-6">
                  {/* Sample reviews - in a real app, these would come from an API */}
                  <div className="p-6 border border-neutral-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium">Jane Smith</h4>
                        <ReviewStars rating={5} showCount={false} size={14} />
                      </div>
                      <span className="text-sm text-neutral-500">
                        3 months ago
                      </span>
                    </div>
                    <p>
                      Absolutely love this piece! It's exactly as described and
                      fits perfectly in my living room. The quality is
                      exceptional and it was worth every penny.
                    </p>
                  </div>
                  <div className="p-6 border border-neutral-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium">Mark Johnson</h4>
                        <ReviewStars rating={4} showCount={false} size={14} />
                      </div>
                      <span className="text-sm text-neutral-500">
                        1 month ago
                      </span>
                    </div>
                    <p>
                      Great product overall. Shipping was fast and the assembly
                      was straightforward. Only giving 4 stars because the color
                      is slightly different than what appears in the photos.
                    </p>
                  </div>
                </div>
              </div>}
          </div>
        </div>
        {/* Related products */}
        <div className="mt-16">
          <h2 className="mb-8 text-2xl font-medium">You May Also Like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </div>
    </Layout>;
};