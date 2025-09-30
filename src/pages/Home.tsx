import React from 'react';
import { Layout } from '../components/Layout/Layout';
import { Hero } from '../components/Home/Hero';
import { FeaturedCollections } from '../components/Home/FeaturedCollections';
import { BestsellerCarousel } from '../components/Home/BestsellerCarousel';
import { Testimonials } from '../components/Home/Testimonials';
import { Newsletter } from '../components/Home/Newsletter';
export const Home = () => {
  return <Layout>
      <Hero />
      <FeaturedCollections />
      <BestsellerCarousel />
      <Testimonials />
      <Newsletter />
    </Layout>;
};