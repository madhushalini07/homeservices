import React, { useEffect, useState } from 'react';
import { apiGet } from '../lib/api';

type Service = {
  id: number;
  name: string;
  description: string;
  priceFrom: number;
};

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const localServices: Service[] = [
  { id: 1, name: 'Plumbing', description: 'Fix leaks, install fixtures, and more.', priceFrom: 499 },
  { id: 2, name: 'Electrical', description: 'Repairs and installations by certified pros.', priceFrom: 599 },
  { id: 3, name: 'Cleaning', description: 'Standard and deep home cleaning.', priceFrom: 399 },
  { id: 4, name: 'Painting', description: 'Interior and exterior painting services.', priceFrom: 1499 },
];

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>(localServices);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet<Service[]>('/api/services');
        setServices(data);
      } catch (e: any) {
        setError('Showing default services while backend is unreachable.');
      }
    })();
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Services</h1>
        <p className="text-gray-600 mt-2">Browse popular task services and book instantly.</p>
        {error && <p className="mt-2 text-xs text-yellow-700">{error}</p>}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div key={svc.id} className="rounded-xl border bg-white/80 backdrop-blur-sm p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-semibold text-lg">{svc.name}</h2>
            <p className="text-sm text-gray-600 mt-1">{svc.description}</p>
            <div className="mt-4 text-sm text-gray-800">From {currency.format(svc.priceFrom)}</div>
            <button className="mt-5 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-white hover:bg-primary-dark">
              Book now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
