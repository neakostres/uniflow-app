import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, CheckCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';

export default function ReportBug() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    description: '',
    location: 'Glavna stavba - Pritličje',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="text-center px-6">
          <CheckCircle className="w-20 h-20 mx-auto mb-4" style={{ color: '#22C55E' }} />
          <h2 className="text-2xl mb-2">Hvala!</h2>
          <p className="text-gray-600">Vaše poročilo je bilo uspešno poslano.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center mb-6">
        <button onClick={() => navigate('/home')} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl">Prijavi napako</h1>
          <p className="text-sm text-gray-500">Pomagaj nam izboljšati aplikacijo</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-4 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="description">Opis napake</Label>
          <Textarea
            id="description"
            placeholder="Opiši težavo, ki si jo opazil/a..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            rows={6}
            className="rounded-2xl"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Lokacija</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="pl-10 rounded-2xl"
            />
          </div>
          <p className="text-xs text-gray-500">Lokacija je bila samodejno določena</p>
        </div>

        <div className="space-y-2">
          <Label>Slika (neobvezno)</Label>
          <Card className="p-8 rounded-2xl border-2 border-dashed border-gray-300 hover:border-gray-400 cursor-pointer transition-colors">
            <div className="flex flex-col items-center text-center">
              <Camera className="w-12 h-12 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">Naloži sliko</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG do 5MB</p>
            </div>
          </Card>
        </div>

        <Button
          type="submit"
          className="w-full rounded-2xl"
          style={{ backgroundColor: '#2563EB' }}
        >
          Pošlji poročilo
        </Button>
      </form>
    </div>
  );
}
