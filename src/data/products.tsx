import React, { memo } from 'react';
export interface Product {
  id: string;
  name: string;
  category: string;
  collection: string;
  price: number;
  salePrice?: number;
  images: string[];
  thumbnail: string;
  description: string;
  shortDescription: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  materials: string[];
  colors: string[];
  inStock: boolean;
  featured: boolean;
  bestseller: boolean;
  rating: number;
  reviews: number;
  new: boolean;
}
export const products: Product[] = [{
  id: '1',
  name: 'Aria Lounge Chair',
  category: 'chairs',
  collection: 'living-room',
  price: 499,
  images: ['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Aria Lounge Chair combines comfort with sleek design. Its curved wooden frame and plush upholstery create a perfect balance of style and relaxation. Ideal for any modern living space.',
  shortDescription: 'Sleek lounge chair with curved wooden frame and plush upholstery.',
  dimensions: {
    width: 75,
    height: 80,
    depth: 85
  },
  materials: ['Solid oak', 'Premium fabric', 'High-density foam'],
  colors: ['Beige', 'Gray', 'Navy'],
  inStock: true,
  featured: true,
  bestseller: true,
  rating: 4.8,
  reviews: 124,
  new: false
}, {
  id: '2',
  name: 'Nova Coffee Table',
  category: 'tables',
  collection: 'living-room',
  price: 349,
  salePrice: 299,
  images: ['https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Nova Coffee Table features a striking geometric design with a marble top and brass-finished legs. The perfect centerpiece for your living room, this table combines luxury materials with contemporary design.',
  shortDescription: 'Geometric coffee table with marble top and brass-finished legs.',
  dimensions: {
    width: 120,
    height: 45,
    depth: 70
  },
  materials: ['Marble', 'Brass-finished steel'],
  colors: ['White/Brass', 'Black/Brass'],
  inStock: true,
  featured: true,
  bestseller: true,
  rating: 4.7,
  reviews: 89,
  new: false
}, {
  id: '3',
  name: 'Serene Bed Frame',
  category: 'beds',
  collection: 'bedroom',
  price: 899,
  images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Serene Bed Frame combines modern design with unparalleled comfort. Its upholstered headboard and solid wood frame create a sturdy yet elegant centerpiece for any bedroom.',
  shortDescription: 'Modern bed frame with upholstered headboard and solid wood frame.',
  dimensions: {
    width: 160,
    height: 110,
    depth: 210
  },
  materials: ['Solid walnut', 'Premium fabric'],
  colors: ['Light Gray', 'Dark Gray', 'Beige'],
  inStock: true,
  featured: true,
  bestseller: false,
  rating: 4.9,
  reviews: 76,
  new: true
}, {
  id: '4',
  name: 'Aspect Desk',
  category: 'desks',
  collection: 'office',
  price: 599,
  images: ['https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Aspect Desk is designed for productivity and style. With a spacious work surface and integrated cable management, this desk keeps your workspace organized while its sleek design enhances your office decor.',
  shortDescription: 'Sleek desk with spacious work surface and integrated cable management.',
  dimensions: {
    width: 140,
    height: 75,
    depth: 70
  },
  materials: ['Oak veneer', 'Powder-coated steel'],
  colors: ['Natural/Black', 'Walnut/Black', 'White/Black'],
  inStock: true,
  featured: false,
  bestseller: true,
  rating: 4.6,
  reviews: 52,
  new: false
}, {
  id: '5',
  name: 'Solace Outdoor Sofa',
  category: 'sofas',
  collection: 'outdoor',
  price: 1299,
  salePrice: 999,
  images: ['https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Solace Outdoor Sofa is built to withstand the elements while providing exceptional comfort. Its weather-resistant materials and plush cushions make it perfect for outdoor lounging.',
  shortDescription: 'Weather-resistant outdoor sofa with plush cushions.',
  dimensions: {
    width: 220,
    height: 85,
    depth: 90
  },
  materials: ['Powder-coated aluminum', 'Weather-resistant fabric', 'Quick-dry foam'],
  colors: ['Charcoal', 'Beige', 'Navy'],
  inStock: false,
  featured: true,
  bestseller: false,
  rating: 4.5,
  reviews: 38,
  new: true
}, {
  id: '6',
  name: 'Lumen Floor Lamp',
  category: 'lighting',
  collection: 'living-room',
  price: 249,
  images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Lumen Floor Lamp combines form and function with its adjustable arm and elegant design. The warm light it casts creates a cozy atmosphere in any room.',
  shortDescription: 'Elegant floor lamp with adjustable arm and warm lighting.',
  dimensions: {
    width: 30,
    height: 160,
    depth: 30
  },
  materials: ['Brass', 'Marble', 'Linen shade'],
  colors: ['Brass/White', 'Black/White'],
  inStock: true,
  featured: false,
  bestseller: true,
  rating: 4.7,
  reviews: 65,
  new: false
}, {
  id: '7',
  name: 'Harmony Dining Table',
  category: 'tables',
  collection: 'dining',
  price: 799,
  images: ['https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Harmony Dining Table is the perfect centerpiece for memorable gatherings. Its solid wood construction and timeless design make it a piece that will be cherished for generations.',
  shortDescription: 'Solid wood dining table with timeless design.',
  dimensions: {
    width: 180,
    height: 75,
    depth: 90
  },
  materials: ['Solid oak', 'Brass accents'],
  colors: ['Natural Oak', 'Walnut'],
  inStock: true,
  featured: true,
  bestseller: true,
  rating: 4.9,
  reviews: 42,
  new: false
}, {
  id: '8',
  name: 'Zenith Bookshelf',
  category: 'storage',
  collection: 'living-room',
  price: 449,
  images: ['https://images.unsplash.com/photo-1594620302200-9a762244a156?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1588279102080-a6cc2996c859?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'],
  thumbnail: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
  description: 'The Zenith Bookshelf combines open and closed storage to showcase your favorite items while concealing others. Its modular design allows for customization to fit your space perfectly.',
  shortDescription: 'Modular bookshelf with open and closed storage.',
  dimensions: {
    width: 120,
    height: 180,
    depth: 35
  },
  materials: ['Engineered wood', 'Steel'],
  colors: ['White/Oak', 'Black/Walnut'],
  inStock: true,
  featured: false,
  bestseller: false,
  rating: 4.6,
  reviews: 29,
  new: true
}];
export const collections = [{
  id: 'living-room',
  name: 'Living Room',
  image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  description: 'Create a welcoming space with our curated living room collection'
}, {
  id: 'bedroom',
  name: 'Bedroom',
  image: 'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  description: 'Transform your bedroom into a peaceful sanctuary'
}, {
  id: 'office',
  name: 'Office',
  image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  description: 'Elevate your workspace with functional and stylish furniture'
}, {
  id: 'outdoor',
  name: 'Outdoor',
  image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  description: 'Extend your living space to the outdoors with weather-resistant furniture'
}];
export const testimonials = [{
  id: '1',
  name: 'Sarah Johnson',
  location: 'New York, NY',
  text: "I've furnished my entire apartment with pieces from Lumina. The quality is exceptional, and the designs are timeless. Customer service was also top-notch when I had questions about delivery.",
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  rating: 5
}, {
  id: '2',
  name: 'Michael Chen',
  location: 'San Francisco, CA',
  text: "The Aria Lounge Chair exceeded my expectations. It's not only beautiful but incredibly comfortable. Worth every penny for the craftsmanship and design.",
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  rating: 5
}, {
  id: '3',
  name: 'Emma Rodriguez',
  location: 'Chicago, IL',
  text: 'I was hesitant to buy furniture online, but Lumina made the process seamless. The Nova Coffee Table is even more stunning in person, and it arrived perfectly packaged and on time.',
  avatar: 'https://randomuser.me/api/portraits/women/63.jpg',
  rating: 4
}];