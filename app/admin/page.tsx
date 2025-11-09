'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';

interface Event {
  _id: string;
  eventName: string;
  eventDate: string;
  posterUrl: string;
  clubName: string;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/events');
      const data = await response.json();
      setEvents(data.events || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (eventId: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const response = await fetch(`/api/events?id=${eventId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Event deleted successfully!' });
        fetchEvents();
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: data.message || 'Failed to delete event' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-sm mt-1 text-purple-100">
              Welcome, {session.user?.name} - Manage All Events
            </p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="bg-white text-purple-600 px-6 py-2 rounded-lg hover:bg-purple-50 transition font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <span className="text-3xl">📅</span>
              </div>
              <div className="ml-4">
                <p className="text-gray-600 text-sm">Total Events</p>
                <p className="text-2xl font-bold text-gray-800">{events.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <span className="text-3xl">🎯</span>
              </div>
              <div className="ml-4">
                <p className="text-gray-600 text-sm">Unique Clubs</p>
                <p className="text-2xl font-bold text-gray-800">
                  {new Set(events.map(e => e.clubName)).size}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <span className="text-3xl">⏰</span>
              </div>
              <div className="ml-4">
                <p className="text-gray-600 text-sm">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-800">
                  {events.filter(e => new Date(e.eventDate) > new Date()).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {message.text && (
          <div
            className={`mb-6 px-4 py-3 rounded ${
              message.type === 'success'
                ? 'bg-green-100 border border-green-400 text-green-700'
                : 'bg-red-100 border border-red-400 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Events List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">All Events Management</h2>
            <p className="text-sm text-gray-600 mt-1">View and manage all uploaded events</p>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="text-lg text-gray-600">Loading events...</div>
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <span className="text-5xl mb-4 block">📭</span>
                <p className="text-lg">No events found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Poster</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Event Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Club Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {events.map((event) => (
                      <tr key={event._id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-4">
                          <div className="relative h-16 w-24 rounded overflow-hidden">
                            <Image
                              src={event.posterUrl}
                              alt={event.eventName}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-gray-900">{event.eventName}</p>
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            {event.clubName}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm text-gray-600">
                            {format(new Date(event.eventDate), 'PPP')}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => handleDelete(event._id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-medium"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
