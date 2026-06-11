import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const suggestions = [
  'Kje je referat?',
  'Kdaj imam naslednje predavanje?',
  'Kje je najbližja menza?',
  'Kako pridem do knjižnice?',
];

const initialMessages = [
  {
    id: 1,
    text: 'Pozdravljeni! Sem UniFlow AI asistent. Kako vam lahko pomagam?',
    isBot: true,
    timestamp: '10:30',
  },
];

export default function AIChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date().toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: `Razumem vprašanje o "${inputText}". Referat se nahaja v glavni stavbi, pritličje. Ali želite navigacijo do tja?`,
        isBot: true,
        timestamp: new Date().toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);

    setInputText('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center">
        <button onClick={() => navigate('/home')} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl">AI Pomočnik</h1>
          <p className="text-xs text-gray-500">UniFlow AI</p>
        </div>
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="p-4">
          <p className="text-sm text-gray-600 mb-3">Predlogi:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-4 py-2 bg-white rounded-full text-sm hover:shadow-md transition-shadow"
                style={{ border: '1px solid #2563EB', color: '#2563EB' }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                message.isBot
                  ? 'bg-white shadow-sm'
                  : 'text-white'
              }`}
              style={message.isBot ? {} : { backgroundColor: '#2563EB' }}
            >
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${message.isBot ? 'text-gray-400' : 'text-blue-100'}`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Vprašaj UniFlow AI..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 rounded-full"
          />
          <Button
            onClick={handleSend}
            className="rounded-full w-12 h-12 p-0"
            style={{ backgroundColor: '#2563EB' }}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
