import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ARNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.destination || 'Cilj';

  return (
    <div className="min-h-screen bg-black relative" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Camera Background Simulation */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1667752392130-df69db54f62f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWdtZW50ZWQlMjByZWFsaXR5JTIwY2FtZXJhJTIwdmlld3xlbnwxfHx8fDE3NjY1MDU0Njh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="AR View"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      {/* Header */}
      <div className="relative z-10 bg-black/50 backdrop-blur-sm p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-white">AR Navigacija</h1>
        <div className="w-6" />
      </div>

      {/* AR Overlay */}
      <div className="relative z-10 h-[calc(100vh-180px)] flex items-center justify-center">
        {/* Direction Arrow */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 mb-4">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-bounce">
              <defs>
                <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#2563EB', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#60A5FA', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <path
                d="M 50 10 L 70 40 L 60 40 L 60 90 L 40 90 L 40 40 L 30 40 Z"
                fill="url(#arrowGradient)"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Distance Info */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-lg">
            <p className="text-center">
              <span className="text-3xl block mb-1">20 m</span>
              <span className="text-sm text-gray-600">Pojdi naravnost</span>
            </p>
          </div>
        </div>

        {/* Direction Indicators */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <div className="w-2 h-2 rounded-full bg-blue-300" />
          </div>
        </div>
      </div>

      {/* Bottom Info Card */}
      <div className="relative z-10 absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6">
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-1">Cilj</p>
          <h2 className="text-xl">{destination}</h2>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500">Preostala razdalja</p>
            <p className="text-lg">~20 m</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Predviden čas</p>
            <p className="text-lg">~1 min</p>
          </div>
        </div>

        <Button
          onClick={() => navigate('/home')}
          variant="outline"
          className="w-full rounded-2xl"
        >
          <X className="mr-2 w-5 h-5" />
          Končaj navigacijo
        </Button>
      </div>
    </div>
  );
}
