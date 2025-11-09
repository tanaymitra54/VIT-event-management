import Link from 'next/link';
import './home-buttons.css';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            VIT Event Management
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Club Leaders Upload Events - No Login Required!
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto">
            Club leaders can easily upload event details with poster, name, club name and date.
            Admin can manage all events from the admin dashboard.
          </p>

          <div className="flex gap-6 justify-center flex-wrap">
            <Link href="/dashboard">
              <button className="custom-button">
                <span className="button_top">
                  Upload Event
                </span>
              </button>
            </Link>
            <Link href="/login">
              <button className="custom-button">
                <span className="button_top">
                  Admin Login
                </span>
              </button>
            </Link>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-900 bg-opacity-80 backdrop-blur-lg p-6 rounded-lg border border-gray-800">
              <h3 className="font-bold text-xl mb-2">No Login Required</h3>
              <p className="text-sm">
                Club leaders can upload events instantly without registration
              </p>
            </div>
            <div className="bg-gray-900 bg-opacity-80 backdrop-blur-lg p-6 rounded-lg border border-gray-800">
              <h3 className="font-bold text-xl mb-2">Easy Upload</h3>
              <p className="text-sm">
                Simply add event name, club name, date and poster image
              </p>
            </div>
            <div className="bg-gray-900 bg-opacity-80 backdrop-blur-lg p-6 rounded-lg border border-gray-800">
              <h3 className="font-bold text-xl mb-2">Admin Access</h3>
              <p className="text-sm">
                Secure admin dashboard to view and manage all events
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
