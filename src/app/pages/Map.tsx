import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Navigation, MapIcon, Search, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useEffect, useState } from 'react';

export default function Map() {
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.destination;
  const [showRoute, setShowRoute] = useState(false);

  useEffect(() => {
    if (destination) {
      setTimeout(() => setShowRoute(true), 500);
    }
  }, [destination]);

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center">
        <button onClick={() => navigate('/home')} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Zemljevid</h1>
      </div>

      {/* Map Container */}
      <div className="relative h-[calc(100vh-160px)] bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Simulated Map View */}
          <div className="relative w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 p-8">
            {/* Grid lines for map effect */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-4 grid-rows-6 h-full">
                {[...Array(24)].map((_, i) => (
                  <div key={i} className="border border-gray-400" />
                ))}
              </div>
            </div>

            {/* Your Location (Blue Dot) */}
            <div
              className="absolute w-4 h-4 rounded-full bg-blue-500 shadow-lg"
              style={{ top: '60%', left: '30%', border: '2px solid white' }}
            >
              <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-75" />
            </div>
            <div
              className="absolute text-xs bg-white px-2 py-1 rounded shadow"
              style={{ top: '60%', left: '35%' }}
            >
              Vi ste tukaj
            </div>

            {/* Destination (Red Dot) */}
            {destination && (
              <>
                <div
                  className="absolute w-4 h-4 rounded-full bg-red-500 shadow-lg"
                  style={{ top: '30%', left: '70%', border: '2px solid white' }}
                />
                <div
                  className="absolute text-xs bg-white px-2 py-1 rounded shadow"
                  style={{ top: '30%', left: '75%' }}
                >
                  {destination}
                </div>

                {/* Route Line */}
                {showRoute && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path
                      d="M 30% 60% Q 50% 40%, 70% 30%"
                      stroke="#2563EB"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="8,4"
                      className="animate-pulse"
                    />
                  </svg>
                )}
              </>
            )}

            {/* Building labels */}
            <div className="absolute top-1/4 left-1/4 text-xs bg-white/80 px-2 py-1 rounded">
              Glavna stavba
            </div>
            <div className="absolute top-1/2 right-1/4 text-xs bg-white/80 px-2 py-1 rounded">
              Poslovna stavba
            </div>
          </div>
        </div>

        {/* Info Card */}
        {destination && (
          <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-2xl shadow-lg">
            <h3 className="mb-2">Pot do: {destination}</h3>
            <p className="text-sm text-gray-600 mb-4">
              Približna razdalja: ~50m | ~2 min hoje
            </p>
            <Button
              onClick={() => navigate('/ar-navigation', { state: { destination } })}
              className="w-full rounded-2xl"
              style={{ backgroundColor: '#2563EB' }}
            >
              <Navigation className="mr-2 w-5 h-5" />
              Začni AR navigacijo
            </Button>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="flex justify-around">
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/home')}>
            <MapIcon className="w-6 h-6 mb-1" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/search')}>
            <Search className="w-6 h-6 mb-1" />
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center" style={{ color: '#2563EB' }}>
            <MapIcon className="w-6 h-6 mb-1" />
            <span className="text-xs">Map</span>
          </button>
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/profile')}>
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
