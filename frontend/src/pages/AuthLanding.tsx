import React from 'react';
import { Link } from 'react-router-dom';

const AuthLanding: React.FC = () => {
  return (
    <section className="relative min-h-[80vh]">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/landing.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative mx-auto max-w-6xl px-4 py-20 flex items-center min-h-[80vh]">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">Book trusted task services in minutes</h1>
          <p className="mt-4 text-white/90 md:text-lg">Plumbing, electrical, cleaning and more. Compare ratings, schedule instantly, and track your service in real-time.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-white hover:bg-primary-dark">Get started</Link>
            <Link to="/login" className="inline-flex items-center justify-center rounded-md border border-white/70 px-5 py-2.5 text-white hover:bg-white hover:text-gray-900">I already have an account</Link>
          </div>
        </div>
      </div>

      {/* Fallback note when video is missing */}
      <div className="sr-only">Place a video file at public/landing.mp4 to see the background.</div>
    </section>
  );
};

export default AuthLanding;
