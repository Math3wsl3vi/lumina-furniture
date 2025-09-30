import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
export const Hero = () => {
  return <section className="relative h-[80vh] min-h-[600px] bg-neutral-100">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80" alt="Modern living room with stylish furniture" className="object-cover w-full h-full" />
        <div className="absolute inset-0 bg-neutral-900 bg-opacity-40"></div>
      </div>
      <div className="relative flex flex-col justify-center h-full container">
        <div className="max-w-xl p-6 bg-white bg-opacity-90 md:p-10">
          <h1 className="mb-4 text-4xl font-medium leading-tight md:text-5xl lg:text-6xl">
            Furniture for Modern Living
          </h1>
          <p className="mb-8 text-lg text-neutral-800">
            Timeless designs crafted with exceptional materials for spaces that
            inspire.
          </p>
          <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
            <Link to="/shop" className="btn-primary">
              Shop Collection
            </Link>
            <Link to="/about" className="flex items-center text-neutral-800 hover:text-primary">
              <span className="mr-2">Our Story</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>;
};