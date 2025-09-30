import React from 'react';
import { Link } from 'react-router-dom';
import { collections } from '../../data/products';
export const FeaturedCollections = () => {
  return <section className="bg-white section-padding">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-medium md:text-4xl">
            Our Collections
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-600">
            Explore our carefully curated collections designed for every space
            in your home.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {collections.map(collection => <Link key={collection.id} to={`/shop/${collection.id}`} className="group block overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
              <div className="relative h-80 overflow-hidden">
                <img src={collection.image} alt={collection.name} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="mb-2 text-xl font-medium">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-neutral-200">
                    {collection.description}
                  </p>
                </div>
              </div>
            </Link>)}
        </div>
      </div>
    </section>;
};