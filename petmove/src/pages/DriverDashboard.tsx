import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, DollarSign, Star, MapPin, Clock, Check, X, PawPrint, TrendingUp } from 'lucide-react';

const MOCK_REQUESTS = [
  { id: 'r1', petName: 'Buddy', petSpecies: 'dog', ownerName: 'Maria Silva', origin: 'Rua das Flores, 123 - Moema', destination: 'Clínica VetCare - Ibirapuera', distance: 4.2, price: 38.5, eta: 8, urgent: false },
  { id: 'r2', petName: 'Mia', petSpecies: 'cat', ownerName: 'João Costa', origin: 'Av. Paulista, 900', destination: 'PetShop TopPet - Jardins', distance: 2.8, price: 28.0, eta: 5, urgent: false },
  { id: 'r3', petName: 'Rex', petSpecies: 'dog', ownerName: 'Ana Oliveira', origin: 'Al. Santos, 200', destination: 'Clínica 24h PetUrgência', distance: 6.1, price: 65.0, eta: 3, urgent: true },
];

const PET_EMOJIS: Record<string, string> = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

export default function DriverDashboard() {
  const [online, setOnline] = useState(false);
  const [accepted, setAccepted] = useState<string[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const visibleRequests = MOCK_REQUESTS.filter((r) => !accepted.includes(r.id) && !rejected.includes(r.id));

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900">Painel do Motorista</h1>
              <p className="text-sm text-gray-500">Bem-vindo, Carlos!</p>
            </div>
          </div>
          <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">Tutor →</Link>
        </div>

        {/* Online toggle */}
        <div className={`rounded-2xl p-5 mb-6 transition-all ${online ? 'bg-green-600 text-white' : 'bg-white border border-gray-100'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`font-black text-lg ${online ? 'text-white' : 'text-gray-900'}`}>
                {online ? '🟢 Você está online' : '⚫ Você está offline'}
              </p>
              <p className={`text-sm mt-0.5 ${online ? 'text-green-100' : 'text-gray-500'}`}>
                {online ? 'Recebendo solicitações de transporte.' : 'Ative para receber solicitações.'}
              </p>
            </div>
            <button
              onClick={() => setOnline(!online)}
              className={`relative w-14 h-7 rounded-full transition-all ${online ? 'bg-green-400' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-all ${online ? 'left-7' : 'left-0.5'}`}></div>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { icon: Car, label: 'Hoje', value: '3', color: 'text-blue-600' },
            { icon: DollarSign, label: 'Ganhos', value: 'R$87', color: 'text-green-600' },
            { icon: Star, label: 'Nota', value: '4.98', color: 'text-yellow-500' },
            { icon: TrendingUp, label: 'Semana', value: 'R$420', color: 'text-purple-600' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
              <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
              <p className={`font-black text-sm ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Requests */}
        {online && (
          <section className="mb-6">
            <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Solicitações próximas
              {visibleRequests.length > 0 && (
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">{visibleRequests.length}</span>
              )}
            </h2>

            {visibleRequests.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-gray-200">
                <div className="text-4xl mb-2">🔍</div>
                <p className="text-gray-500 text-sm">Aguardando solicitações...</p>
                <p className="text-xs text-gray-400 mt-1">Quando um tutor solicitar, aparecerá aqui.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {visibleRequests.map((req) => (
                  <div key={req.id} className={`bg-white rounded-2xl p-5 shadow-sm border-2 transition-all ${req.urgent ? 'border-red-200 bg-red-50' : 'border-gray-100'}`}>
                    {req.urgent && (
                      <div className="flex items-center gap-1.5 text-red-600 text-xs font-bold mb-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        EMERGÊNCIA — Prioridade máxima
                      </div>
                    )}

                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-3xl">
                        {PET_EMOJIS[req.petSpecies]}
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-gray-900">{req.petName}</p>
                        <p className="text-xs text-gray-500">Tutor: {req.ownerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-green-600 text-xl">R$ {req.price.toFixed(2)}</p>
                        <p className="text-xs text-gray-400">{req.distance} km</p>
                      </div>
                    </div>

                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                        {req.origin}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                        {req.destination}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Clock className="w-3.5 h-3.5" />
                        Chegar em ~{req.eta} min
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                        R$ {(req.price / req.distance).toFixed(2)}/km
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setRejected((p) => [...p, req.id])}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm"
                      >
                        <X className="w-4 h-4" /> Recusar
                      </button>
                      <button
                        onClick={() => setAccepted((p) => [...p, req.id])}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md ${
                          req.urgent ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-green-600 hover:bg-green-700 text-white'
                        }`}
                      >
                        <Check className="w-4 h-4" /> Aceitar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Accepted trips */}
        {accepted.length > 0 && (
          <section>
            <h2 className="text-lg font-black text-gray-900 mb-4">Viagens aceitas</h2>
            <div className="space-y-3">
              {MOCK_REQUESTS.filter((r) => accepted.includes(r.id)).map((req) => (
                <div key={req.id} className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">{PET_EMOJIS[req.petSpecies]}</div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm">{req.petName} • {req.ownerName}</p>
                    <p className="text-xs text-green-700">A caminho • {req.destination}</p>
                  </div>
                  <p className="font-black text-green-700">R$ {req.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {!online && (
          <div className="text-center py-10">
            <div className="text-5xl mb-3">😴</div>
            <p className="text-gray-500 text-sm">Ative o modo online para começar a receber solicitações.</p>
          </div>
        )}
      </div>
    </div>
  );
}
