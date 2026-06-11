import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Camera } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const studentId = Math.floor(10000000 + Math.random() * 90000000).toString();

    setUser({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      studentId: studentId,
      year: '1. letnik'
    });

    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      <div className="w-full px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-2" style={{ color: '#2563EB' }}>Registracija</h1>
          <p className="text-gray-600">Ustvari nov račun</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300">
              <Camera className="w-8 h-8 text-gray-500" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="firstName">Ime</Label>
            <Input
              id="firstName"
              placeholder="Ime"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
              className="rounded-2xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Priimek</Label>
            <Input
              id="lastName"
              placeholder="Priimek"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
              className="rounded-2xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="vnesite@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="rounded-2xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Geslo</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="rounded-2xl"
            />
          </div>

          <Button
            type="submit"
            className="w-full rounded-2xl mt-6"
            style={{ backgroundColor: '#2563EB' }}
          >
            Ustvari račun
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-sm"
            style={{ color: '#2563EB' }}
          >
            ← Nazaj na prijavo
          </button>
        </div>
      </div>
    </div>
  );
}
