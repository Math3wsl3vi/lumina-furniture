import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { CartItem } from '../components/Cart/CartItem';
import { ShoppingCartIcon, ArrowRightIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
export const Cart = () => {
  const {
    items,
    itemCount,
    subtotal,
    clearCart
  } = useCart();
  // Calculate shipping (free over $50)
  const shipping = subtotal >= 50 || subtotal === 0 ? 0 : 10;
  // Calculate tax (e.g., 8%)
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  // Calculate total
  const total = subtotal + shipping + tax;
  if (items.length === 0) {
    return <Layout>
        <div className="container py-16 text-center">
          <div className="mb-6 text-neutral-400">
            <ShoppingCartIcon size={64} className="mx-auto" />
          </div>
          <h1 className="mb-4 text-2xl font-medium">Your Cart is Empty</h1>
          <p className="mb-8 text-neutral-600">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </Layout>;
  }
  return <Layout>
      <div className="container py-8 md:py-12">
        <h1 className="mb-8 text-3xl font-medium">Your Cart</h1>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart items */}
          <div className="lg:col-span-2">
            <div className="mb-6 border-b border-neutral-200">
              <div className="flex items-center justify-between pb-4">
                <span>
                  {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
                </span>
                <button onClick={clearCart} className="text-sm text-neutral-600 hover:text-primary">
                  Clear Cart
                </button>
              </div>
            </div>
            {/* Cart item list */}
            <div className="space-y-0">
              {items.map(item => <CartItem key={item.product.id} product={item.product} quantity={item.quantity} />)}
            </div>
            {/* Continue shopping */}
            <div className="mt-8">
              <Link to="/shop" className="flex items-center text-primary hover:text-primary-dark">
                <ArrowRightIcon size={16} className="mr-2 rotate-180" />
                Continue Shopping
              </Link>
            </div>
          </div>
          {/* Order summary */}
          <div>
            <div className="p-6 border border-neutral-200 bg-neutral-50">
              <h2 className="mb-6 text-xl font-medium">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  {shipping === 0 ? <span className="text-green-600">Free</span> : <span>${shipping.toFixed(2)}</span>}
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="pt-4 mt-4 border-t border-neutral-200">
                  <div className="flex items-center justify-between text-lg font-medium">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link to="/checkout" className="w-full btn-primary">
                  Proceed to Checkout
                </Link>
              </div>
              <div className="mt-4 text-center text-sm text-neutral-500">
                <p>We accept Credit Card, PayPal, and M-Pesa</p>
              </div>
            </div>
            {/* Shipping policy */}
            <div className="p-4 mt-6 text-sm border border-neutral-200">
              <p className="mb-2">
                <strong>Free shipping</strong> on orders over $50
              </p>
              <p>
                <strong>30-day returns</strong> on all purchases
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>;
};