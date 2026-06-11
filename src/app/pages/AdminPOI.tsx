import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Edit, Trash2, MapPin } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

const initialLocations = [
  { id: 1, name: 'P02 – Učilnica', building: 'Poslovna stavba', floor: '2' },
  { id: 2, name: 'Referat', building: 'Glavna stavba', floor: 'P' },
  { id: 3, name: 'Knjižnica', building: 'Glavna stavba', floor: '1' },
  { id: 4, name: 'P12 – Računalniška učilnica', building: 'Poslovna stavba', floor: '1' },
  { id: 5, name: 'Menza', building: 'Družabna stavba', floor: 'P' },
];

export default function AdminPOI() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState(initialLocations);

  const handleDelete = (id: number) => {
    setLocations(locations.filter(loc => loc.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm mb-6">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate('/home')} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">Admin - POI Management</h1>
            <p className="text-sm text-gray-500">Upravljanje točk zanimanja</p>
          </div>
        </div>

        <Button
          className="w-full rounded-2xl"
          style={{ backgroundColor: '#22C55E' }}
        >
          <Plus className="mr-2 w-5 h-5" />
          Dodaj novo lokacijo
        </Button>
      </div>

      {/* Locations List */}
      <div className="px-4 space-y-3 pb-6">
        {locations.map((location) => (
          <Card key={location.id} className="p-4 rounded-2xl">
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                <MapPin className="w-5 h-5" style={{ color: '#2563EB' }} />
              </div>

              <div className="flex-1">
                <h3 className="mb-1">{location.name}</h3>
                <p className="text-sm text-gray-600">{location.building}</p>
                <p className="text-xs text-gray-400">Nadstropje: {location.floor}</p>
              </div>

              <div className="flex space-x-2">
                <button
                  className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center hover:bg-blue-100 transition-colors"
                >
                  <Edit className="w-4 h-4" style={{ color: '#2563EB' }} />
                </button>
                <button
                  onClick={() => handleDelete(location.id)}
                  className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors"
                >
                  <Trash2 className="w-4 h-4" style={{ color: '#EF4444' }} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-4 pb-6">
        <Card
          className="p-4 rounded-2xl cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => navigate('/admin/map-upload')}
        >
          <div className="flex items-center justify-between">
            <span>Naloži zemljevid →</span>
            <MapPin className="w-5 h-5 text-gray-400" />
          </div>
        </Card>
      </div>
    </div>
  );
}
