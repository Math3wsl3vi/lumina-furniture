import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, TwitterIcon, ArrowRightIcon } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-neutral-900 text-neutral-100">
      <div className="container section-padding">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-xl font-serif font-medium">Lumina</h3>
            <p className="mb-4 text-neutral-300">
              Crafting beautiful furniture for modern living spaces since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-neutral-300 hover:text-white">
                <InstagramIcon size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-neutral-300 hover:text-white">
                <FacebookIcon size={20} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="text-neutral-300 hover:text-white">
                <div size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-neutral-300 hover:text-white">
                <TwitterIcon size={20} />
              </a>
            </div>
          </div>
          {/* Shop */}
          <div>
            <h3 className="mb-4 text-lg font-medium">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop/living-room" className="text-neutral-300 hover:text-white">
                  Living Room
                </Link>
              </li>
              <li>
                <Link to="/shop/bedroom" className="text-neutral-300 hover:text-white">
                  Bedroom
                </Link>
              </li>
              <li>
                <Link to="/shop/office" className="text-neutral-300 hover:text-white">
                  Office
                </Link>
              </li>
              <li>
                <Link to="/shop/outdoor" className="text-neutral-300 hover:text-white">
                  Outdoor
                </Link>
              </li>
              <li>
                <Link to="/shop/decor" className="text-neutral-300 hover:text-white">
                  Decor
                </Link>
              </li>
            </ul>
          </div>
          {/* Help */}
          <div>
            <h3 className="mb-4 text-lg font-medium">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/customer-service" className="text-neutral-300 hover:text-white">
                  Customer Service
                </Link>
              </li>
              <li>
                <Link to="/delivery" className="text-neutral-300 hover:text-white">
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-neutral-300 hover:text-white">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-neutral-300 hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-300 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-lg font-medium">Stay Updated</h3>
            <p className="mb-4 text-neutral-300">
              Subscribe to our newsletter for the latest products and offers.
            </p>
            <form className="flex">
              <input type="email" placeholder="Your email address" className="flex-1 px-4 py-2 text-neutral-900 bg-white" required />
              <button type="submit" className="p-2 text-white bg-primary hover:bg-primary-dark" aria-label="Subscribe">
                <ArrowRightIcon size={20} />
              </button>
            </form>
          </div>
        </div>
        <div className="pt-8 mt-8 border-t border-neutral-800 text-neutral-400 text-sm">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <p>
              &copy; {new Date().getFullYear()} Lumina Furniture. All rights
              reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-white">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="hover:text-white">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};