import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

const scheduleData = [
  {
    id: 1,
    time: '10:00',
    subject: 'Matematika',
    room: 'P02',
    duration: '2h',
    professor: 'Prof. dr. Novak',
  },
  {
    id: 2,
    time: '12:00',
    subject: 'Programiranje',
    room: 'P12',
    duration: '2h',
    professor: 'Prof. dr. Kovač',
  },
  {
    id: 3,
    time: '15:00',
    subject: 'Fizika',
    room: 'P05',
    duration: '1.5h',
    professor: 'Prof. dr. Horvat',
  },
];

export default function Schedule() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate('/home')} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">Moj urnik</h1>
            <p className="text-sm text-gray-500">Danes, 23. december</p>
          </div>
        </div>

        <Button
          className="w-full rounded-2xl"
          variant="outline"
        >
          Sinhroniziraj urnik
        </Button>
      </div>

      {/* Schedule List */}
      <div className="p-4 space-y-4">
        {scheduleData.map((item, index) => (
          <Card key={item.id} className="p-4 rounded-2xl">
            <div className="flex">
              <div className="mr-4 text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                  style={{ backgroundColor: '#2563EB15' }}
                >
                  <Clock className="w-6 h-6" style={{ color: '#2563EB' }} />
                </div>
                <p className="text-sm">{item.time}</p>
              </div>

              <div className="flex-1">
                <h3 className="mb-1">{item.subject}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.professor}</p>

                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{item.room}</span>
                  <span className="mx-2">•</span>
                  <span>{item.duration}</span>
                </div>

                <Button
                  onClick={() => navigate('/map', { state: { destination: item.room } })}
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                >
                  Navigacija →
                </Button>
              </div>
            </div>

            {index < scheduleData.length - 1 && (
              <div className="mt-4 border-b border-gray-100" />
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
