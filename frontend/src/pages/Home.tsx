import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">India-wide task services</span>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight tracking-tight">Book trusted home services in minutes</h1>
          <p className="mt-4 text-gray-600">Plumbing, electrical, cleaning and more. Compare ratings, schedule instantly.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/services" className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-white hover:bg-primary-dark">Browse Services</Link>
            <Link to="/signup" className="inline-flex items-center justify-center rounded-md border px-5 py-2.5 text-gray-800 hover:bg-gray-50">Create account</Link>
          </div>
          <p className="mt-3 text-xs text-gray-500">Transparent pricing in ₹ INR. No hidden charges.</p>
        </div>
        <div className="rounded-2xl border bg-white/50 backdrop-blur p-6">
          <h2 className="font-semibold mb-3">Popular services</h2>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            <li className="border rounded-md p-3">Plumbing</li>
            <li className="border rounded-md p-3">Electrical</li>
            <li className="border rounded-md p-3">Cleaning</li>
            <li className="border rounded-md p-3">Painting</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Home;
