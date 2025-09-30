import React, { useState } from 'react';
export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this to your API
    console.log('Subscribing email:', email);
    setIsSubmitted(true);
    setEmail('');
    // Reset submission status after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };
  return <section className="bg-secondary-light section-padding">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-3 text-3xl font-medium md:text-4xl">
            Join Our Newsletter
          </h2>
          <p className="mb-8 text-neutral-800">
            Subscribe to receive updates on new collections, special offers, and
            design inspiration.
          </p>
          {isSubmitted ? <div className="p-4 bg-white">
              <p className="text-lg font-medium text-primary">
                Thank you for subscribing!
              </p>
              <p className="text-neutral-600">
                We've sent a confirmation email to your inbox.
              </p>
            </div> : <form onSubmit={handleSubmit} className="flex flex-col space-y-4 sm:flex-row sm:space-y-0">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" required className="flex-1 input-field" aria-label="Email address" />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>}
          <p className="mt-4 text-sm text-neutral-600">
            By subscribing, you agree to our Privacy Policy and consent to
            receive our marketing emails. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>;
};