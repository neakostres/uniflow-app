import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, MapPin, ArrowLeft, MapIcon, User } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';

const locations = [
  { id: 1, name: 'P02 – Učilnica', building: 'Poslovna stavba', floor: 'Nadstropje 2' },
  { id: 2, name: 'Referat', building: 'Glavna stavba', floor: 'Pritličje' },
  { id: 3, name: 'Knjižnica', building: 'Glavna stavba', floor: 'Nadstropje 1' },
  { id: 4, name: 'P12 – Računalniška učilnica', building: 'Poslovna stavba', floor: 'Nadstropje 1' },
  { id: 5, name: 'Menza', building: 'Družabna stavba', floor: 'Pritličje' },
  { id: 6, name: 'Ambulanta', building: 'Glavna stavba', floor: 'Pritličje' },
];

export default function Search() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = locations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate('/home')} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl">Iskanje lokacije</h1>
        </div>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Išči učilnico, pisarno..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-2xl"
          />
        </div>
      </div>

      {/* Results */}
      <div className="p-4 space-y-3 pb-24">
        {filteredLocations.length === 0 ? (
          <div className="text-center text-gray-500 mt-12">
            <p>Ni rezultatov</p>
          </div>
        ) : (
          filteredLocations.map((location) => (
            <Card
              key={location.id}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow rounded-2xl"
              onClick={() => navigate('/map', { state: { destination: location.name } })}
            >
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                  <MapPin className="w-5 h-5" style={{ color: '#2563EB' }} />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">{location.name}</h3>
                  <p className="text-sm text-gray-500">{location.building}</p>
                  <p className="text-xs text-gray-400">{location.floor}</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="flex justify-around">
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/home')}>
            <MapIcon className="w-6 h-6 mb-1" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center" style={{ color: '#2563EB' }}>
            <SearchIcon className="w-6 h-6 mb-1" />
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
