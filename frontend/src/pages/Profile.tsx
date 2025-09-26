import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthed, useAuthUser } from '../lib/auth';
import { apiGetJson } from '../lib/api';

type User = {
  id: number;
  name: string;
  email: string;
};

type Booking = {
  id: number;
  serviceName: string;
  date: string;
  status: string;
  price: number;
};

const Profile: React.FC = () => {
  const authUser = useAuthUser();
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [avatarPreview] = useState<string | null>(null);
  const authed = useAuthed();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authed) {
      navigate('/login');
      return;
    }

    // Try fetching from backend using user id
    if (authUser) {
      (async () => {
        try {
          const fresh = await apiGetJson<User>('/api/auth/me', { id: authUser.id });
          setUser(fresh);
        } catch {
          // fallback to local user if backend not ready
          setUser({ id: authUser.id, name: authUser.name, email: authUser.email });
        }
      })();
    }

    // Mock bookings data
    setBookings([]);

    setLoading(false);
  }, [authed, navigate, authUser]);

  // Avatar upload removed per request

  if (loading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-8">My Profile</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-6">
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            
            {/* Profile Picture */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center overflow-hidden">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-primary">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                )}
              </div>
              {/* Upload controls removed */}
            </div>

            {/* User Details */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <div className="text-gray-900">{user?.name}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="text-gray-900">{user?.email}</div>
              </div>
            </div>

            {/* Action buttons removed */}
          </div>
        </div>

        {/* Services Booked */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-6">
            <h2 className="text-xl font-semibold mb-4">Services Booked</h2>
            
            {bookings.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nothing yet</p>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{booking.serviceName}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>Date: {new Date(booking.date).toLocaleDateString()}</p>
                      <p>Price: ₹{booking.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
