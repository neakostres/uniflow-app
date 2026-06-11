import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';

export default function Login() {
  const navigate = useNavigate();
  const { setUser, user } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      setUser({
        firstName: 'Demo',
        lastName: 'Uporabnik',
        email: email,
        studentId: '63210123',
        year: '2. letnik'
      });
    }

    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      <div className="w-full px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-2" style={{ color: '#2563EB' }}>UniFlow</h1>
          <p className="text-gray-600">Navigacija po kampusu</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="vnesite@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-2xl"
            />
          </div>

          <Button
            type="submit"
            className="w-full rounded-2xl"
            style={{ backgroundColor: '#2563EB' }}
          >
            Prijava
          </Button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <button
            onClick={() => navigate('/register')}
            className="text-sm"
            style={{ color: '#2563EB' }}
          >
            Registracija
          </button>
          <div>
            <button className="text-sm text-gray-500">
              Pozabljeno geslo?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
