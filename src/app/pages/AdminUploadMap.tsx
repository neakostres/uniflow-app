import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, CheckCircle, File } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function AdminUploadMap() {
  const navigate = useNavigate();
  const [uploaded, setUploaded] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleUpload = () => {
    setFileName('floor_plan_level_2.pdf');
    setUploaded(true);
    setTimeout(() => {
      navigate('/admin/poi');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm mb-6">
        <div className="flex items-center">
          <button onClick={() => navigate('/admin/poi')} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl">Naloži zemljevid</h1>
            <p className="text-sm text-gray-500">Admin - Map Upload</p>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="px-4">
        {!uploaded ? (
          <div className="space-y-6">
            <Card className="p-12 rounded-2xl border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-colors">
              <div className="flex flex-col items-center text-center">
                <Upload className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-lg mb-2">Povleci datoteko sem</h3>
                <p className="text-sm text-gray-600 mb-4">ali klikni za izbiro</p>
                <p className="text-xs text-gray-400">PDF, PNG, JPG, SVG do 10MB</p>
              </div>
            </Card>

            <div>
              <h3 className="text-sm mb-3">Navodila:</h3>
              <Card className="p-4 rounded-2xl">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Naloži tloris stavbe v PDF ali slikovnem formatu</li>
                  <li>• Označene morajo biti vse učilnice in lokacije</li>
                  <li>• Priporočena resolucija: 2000x2000px ali višja</li>
                  <li>• Po nalaganju označite točke zanimanja (POI)</li>
                </ul>
              </Card>
            </div>

            <Button
              onClick={handleUpload}
              className="w-full rounded-2xl"
              style={{ backgroundColor: '#2563EB' }}
            >
              Simuliraj nalaganje
            </Button>
          </div>
        ) : (
          <div className="text-center py-12">
            <CheckCircle className="w-20 h-20 mx-auto mb-4" style={{ color: '#22C55E' }} />
            <h2 className="text-2xl mb-2">Uspešno naloženo!</h2>
            <p className="text-gray-600 mb-4">Zemljevid je bil shranjen</p>
            
            <Card className="p-4 rounded-2xl mb-6">
              <div className="flex items-center">
                <File className="w-10 h-10 mr-3" style={{ color: '#2563EB' }} />
                <div className="text-left">
                  <p className="mb-1">{fileName}</p>
                  <p className="text-sm text-gray-500">2.3 MB</p>
                </div>
              </div>
            </Card>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
              <p className="text-sm" style={{ color: '#22C55E' }}>
                ✓ Map updated successfully
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
