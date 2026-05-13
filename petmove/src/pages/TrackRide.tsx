import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Phone, MessageCircle, Star, MapPin, Clock, ChevronLeft, CheckCircle, Car } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';

const PET_EMOJIS: Record<string, string> = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const STATUS_FLOW = ['confirmed', 'in_progress', 'completed'] as const;

export default function TrackRide() {
  const { id } = useParams<{ id: string }>();
  const { bookings, updateBookingStatus, rateBooking } = useApp();
  const navigate = useNavigate();

  const booking = bookings.find((b) => b.id === id);
  const [currentStatus, setCurrentStatus] = useState(booking?.status || 'confirmed');
  const [rating, setRating] = useState(0);
  const [showRating, setShowRating] = useState(false);
  const [rated, setRated] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!booking) return;
    if (booking.status === 'completed') { setShowRating(true); return; }
    if (booking.status === 'cancelled') return;

    const idx = STATUS_FLOW.indexOf(currentStatus as typeof STATUS_FLOW[number]);
    if (idx >= STATUS_FLOW.length - 1) return;

    const delays = [3000, 8000];
    const timer = setTimeout(() => {
      const next = STATUS_FLOW[idx + 1];
      setCurrentStatus(next);
      updateBookingStatus(id!, next);
      if (next === 'completed') setShowRating(true);
    }, delays[idx] || 5000);

    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 2, 100));
    }, 200);

    return () => { clearTimeout(timer); clearInterval(progressInterval); };
  }, [currentStatus]);

  const handleRate = () => {
    if (!rating) return;
    rateBooking(id!, rating);
    setRated(true);
  };

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Corrida não encontrada.</p>
          <Link to="/dashboard" className="text-green-600 font-semibold">Voltar ao início</Link>
        </div>
      </div>
    );
  }

  const statusMessages: Record<string, { title: string; desc: string; emoji: string }> = {
    pending:     { title: 'Buscando motorista...', desc: 'Aguardando confirmação do motorista.', emoji: '🔍' },
    confirmed:   { title: 'Motorista a caminho!', desc: `${booking.driverName} está se preparando.`, emoji: '🚗' },
    in_progress: { title: 'Em viagem!', desc: `${booking.petName} está a caminho do destino.`, emoji: '🐾' },
    completed:   { title: 'Chegou com segurança!', desc: `${booking.petName} chegou ao destino.`, emoji: '✅' },
    cancelled:   { title: 'Viagem cancelada', desc: 'Esta viagem foi cancelada.', emoji: '❌' },
  };

  const msg = statusMessages[currentStatus];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-black text-gray-900">Rastreamento</h1>
          <StatusBadge status={currentStatus as any} />
        </div>

        {/* Map simulation */}
        <div className="bg-gradient-to-br from-green-100 via-green-50 to-blue-50 rounded-3xl h-56 mb-6 relative overflow-hidden border border-green-100 shadow-sm">
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="absolute border border-gray-300" style={{
                left: `${(i % 4) * 25}%`, top: `${Math.floor(i / 4) * 50}%`, width: '25%', height: '50%'
              }}></div>
            ))}
          </div>

          {/* Route line */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 224">
            <path d="M 60 180 Q 150 120 250 100 Q 320 80 340 50" stroke="#22c55e" strokeWidth="3" fill="none" strokeDasharray="8 4" opacity="0.7" />
            <circle cx="60" cy="180" r="6" fill="#22c55e" />
            <circle cx="340" cy="50" r="6" fill="#ef4444" />
            {/* Moving dot */}
            <circle cx={60 + progress * 2.8} cy={180 - progress * 1.3} r="8" fill="#16a34a" className="drop-shadow-md" />
          </svg>

          {/* Status overlay */}
          <div className="absolute top-4 left-4 right-4">
            <div className="glass rounded-2xl p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xl">{msg.emoji}</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{msg.title}</p>
                  <p className="text-xs text-gray-500">{msg.desc}</p>
                </div>
              </div>
              {currentStatus === 'in_progress' && (
                <div className="mt-2 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Driver card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center text-white font-black text-xl">
              {booking.driverName[0]}
            </div>
            <div className="flex-1">
              <p className="font-black text-gray-900">{booking.driverName}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-gray-600">4.98 · Motorista Verificado</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">Fiat Cronos · ABC-1D23</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl flex items-center justify-center transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Trip info */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-50">
            <span className="text-2xl">{PET_EMOJIS[booking.petSpecies]}</span>
            <div>
              <p className="font-bold text-gray-900">{booking.petName}</p>
              <p className="text-xs text-gray-400">Passageiro</p>
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm text-gray-500">
              <Car className="w-4 h-4" />
              <span>{booking.distance} km</span>
            </div>
          </div>

          <div className="space-y-3 mt-4">
            <div className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="text-xs text-gray-400">Origem</p>
                <p className="text-sm font-medium text-gray-900">{booking.origin}</p>
              </div>
            </div>
            <div className="ml-1.5 pl-3 border-l-2 border-dashed border-gray-200 py-1">
              <p className="text-xs text-gray-300">{booking.distance} km</p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-gray-400">Destino</p>
                <p className="text-sm font-medium text-gray-900">{booking.destination}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
            <div className="flex items-center gap-1.5 text-gray-500 text-sm">
              <Clock className="w-4 h-4" />
              <span>{new Date(booking.scheduledAt).toLocaleTimeString('pt-BR', { timeStyle: 'short' })}</span>
            </div>
            <p className="font-black text-xl text-gray-900">R$ {booking.price.toFixed(2)}</p>
          </div>
        </div>

        {/* Rating modal */}
        {showRating && !rated && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-green-100 animate-fade-in">
            <div className="text-center mb-5">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <h3 className="font-black text-gray-900 text-lg">Viagem concluída!</h3>
              <p className="text-gray-500 text-sm mt-1">Como foi a experiência com {booking.driverName}?</p>
            </div>
            <div className="flex justify-center gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => setRating(s)} className={`text-3xl transition-transform hover:scale-125 ${s <= rating ? 'opacity-100' : 'opacity-30'}`}>⭐</button>
              ))}
            </div>
            <button
              onClick={handleRate}
              disabled={!rating}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all"
            >
              Avaliar motorista
            </button>
          </div>
        )}

        {rated && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center animate-fade-in">
            <p className="text-green-700 font-semibold">Obrigado pela avaliação! 🐾</p>
            <button onClick={() => navigate('/dashboard')} className="mt-3 text-green-600 font-bold text-sm hover:underline">Voltar ao início</button>
          </div>
        )}
      </div>
    </div>
  );
}
