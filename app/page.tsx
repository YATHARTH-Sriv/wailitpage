'use client';

import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to join waitlist');
      }

      setSuccess(true);
      setEmail('');
      setName('');
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Starfield background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 100 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-70 animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Coming soon badge */}
        <div className="mb-12 px-4 py-2 rounded-full bg-stone-800 border border-stone-700">
          <span className="text-sm text-stone-400">Coming soon!</span>
        </div>

        {/* Logo */}
        <div className="mb-12 w-20 h-20">
          <svg width="100%" height="100%" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 30C25 22 32 15 42 15C52 15 58 22 58 32C58 42 52 48 42 48C38 48 35 46 33 43" stroke="#EFFF1F" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M33 43C31 41 30 38 30 35C30 26 37 18 47 18" stroke="#EFFF1F" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="text-6xl md:text-6xl font-bold mb-6 leading-tight tracking-tight font-sans">
          Make Finance Easy
        </h1>

        {/* Subtitle */}
        <p className="text-base text-stone-400 mb-12 leading-relaxed max-w-lg font-sans">
          Join the waitlist to get early access of the product
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 bg-stone-900 border border-stone-700 rounded-lg text-white text-sm placeholder-stone-500 focus:outline-none focus:border-stone-600 transition font-sans"
          />
          <input
            type="email"
            placeholder="Your Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 bg-stone-900 border border-stone-700 rounded-lg text-white text-sm placeholder-stone-500 focus:outline-none focus:border-stone-600 transition font-sans"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-stone-800 hover:bg-stone-700 border border-stone-700 rounded-lg text-white font-medium transition disabled:opacity-50 font-sans text-sm"
          >
            {loading ? 'Joining...' : 'Join Waitlist!'}
          </button>
        </form>

        {/* Messages */}
        {success && (
          <p className="mt-6 text-green-400 text-sm font-sans">
            ✓ Successfully joined the waitlist!
          </p>
        )}
        {error && (
          <p className="mt-6 text-red-400 text-sm font-sans">
            {error}
          </p>
        )}

        {/* Footer */}
        <div className="mt-16 text-center border-t border-stone-800 pt-10">
          <p className="text-stone-500 text-sm mb-1 font-sans">
            For any queries, reach out at{' '}
            <a href="https://x.com/hoverwallet" className="text-stone-300 hover:text-white transition">
              X
            </a>
            {' '}
          </p>


        </div>
      </div>
    </div>
  );
}
