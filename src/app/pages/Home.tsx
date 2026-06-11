import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Search, MapIcon, Navigation, Bot, User, Calendar, Bell, Bug } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useUser();

  const menuItems = [
    { icon: MapIcon, label: 'Moja lokacija', path: '/map', color: '#2563EB' },
    { icon: MapIcon, label: 'Zemljevid', path: '/map', color: '#22C55E' },
    { icon: Navigation, label: 'AR navigacija', path: '/ar-navigation', color: '#EF4444' },
    { icon: Bot, label: 'AI pomočnik', path: '/ai-chat', color: '#8B5CF6' },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="p-6 pb-4">
        <h1 className="text-3xl mb-1">Živjo, {user?.firstName || 'Uporabnik'} 👋</h1>
        <p className="text-gray-600">Dobrodošla v UniFlow</p>
      </div>

      {/* Main Search Button */}
      <div className="px-6 mb-6">
        <Button
          onClick={() => navigate('/search')}
          className="w-full h-16 rounded-2xl text-lg"
          style={{ backgroundColor: '#2563EB' }}
        >
          <Search className="mr-2 w-6 h-6" />
          Najdi učilnico
        </Button>
      </div>

      {/* Menu Cards */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-6">
        {menuItems.map((item, index) => (
          <Card
            key={index}
            className="p-6 cursor-pointer hover:shadow-lg transition-shadow rounded-2xl"
            onClick={() => navigate(item.path)}
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon style={{ color: item.color }} className="w-7 h-7" />
              </div>
              <p className="text-sm">{item.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 space-y-3">
        <Card
          className="p-4 cursor-pointer hover:shadow-md transition-shadow rounded-2xl"
          onClick={() => navigate('/schedule')}
        >
          <div className="flex items-center">
            <Calendar className="w-6 h-6 mr-3" style={{ color: '#2563EB' }} />
            <span>Moj urnik</span>
          </div>
        </Card>

        <Card
          className="p-4 cursor-pointer hover:shadow-md transition-shadow rounded-2xl"
          onClick={() => navigate('/notifications')}
        >
          <div className="flex items-center">
            <Bell className="w-6 h-6 mr-3" style={{ color: '#22C55E' }} />
            <span>Obvestila</span>
          </div>
        </Card>

        <Card
          className="p-4 cursor-pointer hover:shadow-md transition-shadow rounded-2xl"
          onClick={() => navigate('/report-bug')}
        >
          <div className="flex items-center">
            <Bug className="w-6 h-6 mr-3" style={{ color: '#EF4444' }} />
            <span>Prijavi napako</span>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="flex justify-around">
          <button className="flex flex-col items-center" style={{ color: '#2563EB' }}>
            <MapIcon className="w-6 h-6 mb-1" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/search')}>
            <Search className="w-6 h-6 mb-1" />
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/map')}>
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
