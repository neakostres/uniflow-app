import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { User, Mail, LogOut, Edit, MapIcon, Search, Save, X } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Input } from '../components/ui/input';

export default function Profile() {
  const navigate = useNavigate();
  const { user, setUser, logout } = useUser();
  const [isEditing, setIsEditing] = useState(false);

  const [editedData, setEditedData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    year: user?.year || ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditClick = () => {
    setEditedData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      year: user?.year || ''
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        firstName: editedData.firstName,
        lastName: editedData.lastName,
        email: editedData.email,
        year: editedData.year
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      year: user?.year || ''
    });
    setIsEditing(false);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-6 shadow-sm">
        <h1 className="text-2xl mb-6">Profil</h1>

        {/* Profile Info */}
        <div className="flex items-center mb-6">
          <Avatar className="w-20 h-20 mr-4">
            <AvatarFallback className="text-2xl" style={{ backgroundColor: '#2563EB', color: 'white' }}>
              {user.firstName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl mb-1">{user.firstName} {user.lastName}</h2>
            <p className="text-sm text-gray-500">Študentka, {user.year}</p>
          </div>
        </div>

        {!isEditing ? (
          <Button
            variant="outline"
            className="w-full rounded-2xl"
            onClick={handleEditClick}
          >
            <Edit className="mr-2 w-4 h-4" />
            Uredi profil
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 rounded-2xl"
              onClick={handleCancel}
            >
              <X className="mr-2 w-4 h-4" />
              Prekliči
            </Button>
            <Button
              className="flex-1 rounded-2xl"
              style={{ backgroundColor: '#2563EB', color: 'white' }}
              onClick={handleSave}
            >
              <Save className="mr-2 w-4 h-4" />
              Shrani
            </Button>
          </div>
        )}
      </div>

      {/* Profile Details */}
      <div className="p-4 space-y-3">
        {isEditing ? (
          <>
            <Card className="p-4 rounded-2xl">
              <label className="text-sm text-gray-500 mb-2 block">Ime</label>
              <Input
                value={editedData.firstName}
                onChange={(e) => setEditedData({ ...editedData, firstName: e.target.value })}
                className="rounded-2xl"
              />
            </Card>

            <Card className="p-4 rounded-2xl">
              <label className="text-sm text-gray-500 mb-2 block">Priimek</label>
              <Input
                value={editedData.lastName}
                onChange={(e) => setEditedData({ ...editedData, lastName: e.target.value })}
                className="rounded-2xl"
              />
            </Card>

            <Card className="p-4 rounded-2xl">
              <label className="text-sm text-gray-500 mb-2 block">Email</label>
              <Input
                type="email"
                value={editedData.email}
                onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                className="rounded-2xl"
              />
            </Card>

            <Card className="p-4 rounded-2xl">
              <label className="text-sm text-gray-500 mb-2 block">Letnik</label>
              <Input
                value={editedData.year}
                onChange={(e) => setEditedData({ ...editedData, year: e.target.value })}
                className="rounded-2xl"
              />
            </Card>

            <Card className="p-4 rounded-2xl bg-gray-100">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-3 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Študentska številka</p>
                  <p>{user.studentId}</p>
                  <p className="text-xs text-gray-400 mt-1">Študentske številke ni mogoče spreminjati</p>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <>
            <Card className="p-4 rounded-2xl">
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p>{user.email}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 rounded-2xl">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-3 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Študentska številka</p>
                  <p>{user.studentId}</p>
                </div>
              </div>
            </Card>
          </>
        )}

        {/* Settings Section */}
        <div className="mt-6">
          <h3 className="text-sm text-gray-500 mb-3 px-2">Nastavitve</h3>

          <Card
            className="p-4 rounded-2xl cursor-pointer hover:shadow-md transition-shadow mb-3"
            onClick={() => navigate('/notifications')}
          >
            <div className="flex items-center justify-between">
              <span>Obvestila</span>
              <span className="text-sm text-gray-400">→</span>
            </div>
          </Card>

          <Card
            className="p-4 rounded-2xl cursor-pointer hover:shadow-md transition-shadow mb-3"
            onClick={() => navigate('/schedule')}
          >
            <div className="flex items-center justify-between">
              <span>Moj urnik</span>
              <span className="text-sm text-gray-400">→</span>
            </div>
          </Card>

          <Card
            className="p-4 rounded-2xl cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate('/report-bug')}
          >
            <div className="flex items-center justify-between">
              <span>Prijavi napako</span>
              <span className="text-sm text-gray-400">→</span>
            </div>
          </Card>
        </div>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full rounded-2xl mt-6"
          style={{ color: '#EF4444', borderColor: '#EF4444' }}
        >
          <LogOut className="mr-2 w-4 h-4" />
          Odjava
        </Button>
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
          <button className="flex flex-col items-center text-gray-500" onClick={() => navigate('/map')}>
            <MapIcon className="w-6 h-6 mb-1" />
            <span className="text-xs">Map</span>
          </button>
          <button className="flex flex-col items-center" style={{ color: '#2563EB' }}>
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
