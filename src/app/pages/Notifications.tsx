import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Clock } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';

const notifications = [
  {
    id: 1,
    title: 'Predavanje čez 15 min',
    message: 'Matematika v učilnici P02',
    time: '5 min',
    read: false,
  },
  {
    id: 2,
    title: 'Sprememba urnika',
    message: 'Programiranje se bo začelo ob 13:00',
    time: '1h',
    read: false,
  },
  {
    id: 3,
    title: 'Nova objava',
    message: 'Profesor je objavil novo gradivo',
    time: '2h',
    read: true,
  },
  {
    id: 4,
    title: 'Prijava na izpit',
    message: 'Rok za prijavo se izteče čez 3 dni',
    time: '1 dan',
    read: true,
  },
];

export default function Notifications() {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate('/home')} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl">Obvestila</h1>
        </div>

        <Card className="p-4 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="notifications">Omogoči obvestila</Label>
              <p className="text-sm text-gray-500">Prejemaj obvestila o urah in spremembah</p>
            </div>
            <Switch
              id="notifications"
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
            />
          </div>
        </Card>
      </div>

      {/* Notifications List */}
      <div className="p-4 space-y-3">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={`p-4 rounded-2xl cursor-pointer hover:shadow-md transition-shadow ${
              !notif.read ? 'border-l-4' : ''
            }`}
            style={!notif.read ? { borderLeftColor: '#2563EB' } : {}}
          >
            <div className="flex items-start">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mr-3"
                style={{ backgroundColor: notif.read ? '#F3F4F6' : '#2563EB15' }}
              >
                <Bell
                  className="w-5 h-5"
                  style={{ color: notif.read ? '#9CA3AF' : '#2563EB' }}
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h3 className={notif.read ? 'text-gray-600' : ''}>{notif.title}</h3>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                <div className="flex items-center text-xs text-gray-400">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{notif.time}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
