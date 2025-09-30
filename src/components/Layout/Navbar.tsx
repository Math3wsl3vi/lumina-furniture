import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, SearchIcon, MenuIcon, XIcon, UserIcon } from 'lucide-react';
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <nav className="container py-4">
        <div className="flex items-center justify-between">
          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-neutral-800" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
              {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold font-serif text-neutral-900">
                Lumina
              </span>
            </Link>
          </div>
          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            <Link to="/" className="text-neutral-800 hover:text-primary">
              Home
            </Link>
            <Link to="/shop" className="text-neutral-800 hover:text-primary">
              Shop
            </Link>
            <Link to="/collections" className="text-neutral-800 hover:text-primary">
              Collections
            </Link>
            <Link to="/about" className="text-neutral-800 hover:text-primary">
              About
            </Link>
            <Link to="/contact" className="text-neutral-800 hover:text-primary">
              Contact
            </Link>
          </div>
          {/* Right icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-neutral-800 hover:text-primary" aria-label="Search">
              <SearchIcon size={20} />
            </button>
            <Link to="/account" className="p-2 text-neutral-800 hover:text-primary" aria-label="My account">
              <UserIcon size={20} />
            </Link>
            <Link to="/cart" className="relative p-2 text-neutral-800 hover:text-primary" aria-label="Shopping cart">
              <ShoppingCartIcon size={20} />
              <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-xs text-white bg-primary rounded-full">
                0
              </span>
            </Link>
          </div>
        </div>
        {/* Mobile menu */}
        {isMenuOpen && <div className="fixed inset-0 z-50 flex lg:hidden bg-white">
            <div className="w-full p-4 mt-16">
              <div className="flex flex-col space-y-6">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-neutral-800">
                  Home
                </Link>
                <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-neutral-800">
                  Shop
                </Link>
                <Link to="/collections" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-neutral-800">
                  Collections
                </Link>
                <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-neutral-800">
                  About
                </Link>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-neutral-800">
                  Contact
                </Link>
              </div>
            </div>
          </div>}
      </nav>
    </header>;
};