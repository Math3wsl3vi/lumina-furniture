import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react';
import { testimonials } from '../../data/products';
export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const nextTestimonial = () => {
    setActiveIndex(prevIndex => (prevIndex + 1) % testimonials.length);
  };
  const prevTestimonial = () => {
    setActiveIndex(prevIndex => prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
  };
  return <section className="bg-white section-padding">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-medium md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-600">
            Real experiences from our valued customers.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative px-8">
            {testimonials.map((testimonial, index) => <div key={testimonial.id} className={`transition-opacity duration-500 ${index === activeIndex ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}>
                <div className="flex flex-col items-center p-6 text-center md:p-10">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 mb-6 rounded-full" />
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-neutral-300'} />)}
                  </div>
                  <blockquote className="mb-6 text-lg italic md:text-xl">
                    "{testimonial.text}"
                  </blockquote>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-neutral-600">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>)}
            <button onClick={prevTestimonial} className="absolute left-0 p-2 transform -translate-y-1/2 border rounded-full top-1/2 border-neutral-300 hover:bg-neutral-100" aria-label="Previous testimonial">
              <ChevronLeftIcon size={24} />
            </button>
            <button onClick={nextTestimonial} className="absolute right-0 p-2 transform -translate-y-1/2 border rounded-full top-1/2 border-neutral-300 hover:bg-neutral-100" aria-label="Next testimonial">
              <ChevronRightIcon size={24} />
            </button>
          </div>
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => <button key={index} onClick={() => setActiveIndex(index)} className={`w-2 h-2 rounded-full ${index === activeIndex ? 'bg-primary' : 'bg-neutral-300'}`} aria-label={`Go to testimonial ${index + 1}`} />)}
          </div>
        </div>
      </div>
    </section>;
};