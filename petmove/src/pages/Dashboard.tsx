import { Link } from 'react-router-dom';
import { Plus, MapPin, Clock, ChevronRight, TrendingUp, PawPrint, Car, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';

const QUICK_ACTIONS = [
  { to: '/book', icon: Car, label: 'Solicitar\nTransporte', color: 'bg-green-600', text: 'text-white' },
  { to: '/my-pets', icon: PawPrint, label: 'Meus\nPets', color: 'bg-orange-50', text: 'text-orange-600' },
  { to: '/history', icon: Clock, label: 'Histórico\nde viagens', color: 'bg-blue-50', text: 'text-blue-600' },
  { to: '/profile', icon: Heart, label: 'Perfil\ne Config.', color: 'bg-purple-50', text: 'text-purple-600' },
];

const PET_EMOJIS: Record<string, string> = {
  dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾',
};

export default function Dashboard() {
  const { user, pets, bookings } = useApp();

  const activeBookings = bookings.filter((b) => ['pending', 'confirmed', 'in_progress'].includes(b.status));
  const recentCompleted = bookings.filter((b) => b.status === 'completed').slice(0, 3);
  const totalTrips = bookings.filter((b) => b.status === 'completed').length;
  const totalSpent = bookings.filter((b) => b.status === 'completed').reduce((s, b) => s + b.price, 0);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-gray-500 text-sm">{greeting},</p>
            <h1 className="text-2xl font-black text-gray-900">{user?.name?.split(' ')[0]} 🐾</h1>
          </div>
          <Link to="/book" className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-2xl text-sm transition-all shadow-md hover:shadow-lg">
            <Plus className="w-4 h-4" />
            Novo transporte
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Pets', value: pets.length, icon: '🐾', color: 'bg-green-50 text-green-700' },
            { label: 'Viagens', value: totalTrips, icon: '🚗', color: 'bg-blue-50 text-blue-700' },
            { label: 'Gasto total', value: `R$ ${totalSpent.toFixed(0)}`, icon: '💰', color: 'bg-orange-50 text-orange-700' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
              <span className="text-2xl">{stat.icon}</span>
              <p className={`text-xl font-black mt-1 ${stat.color.split(' ')[1]}`}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className={`${action.color} rounded-2xl p-4 text-center hover:scale-105 transition-all shadow-sm`}
            >
              <action.icon className={`w-6 h-6 ${action.text} mx-auto mb-2`} />
              <span className={`text-xs font-semibold ${action.text} leading-tight whitespace-pre-line`}>{action.label}</span>
            </Link>
          ))}
        </div>

        {/* Active bookings */}
        {activeBookings.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Em andamento
            </h2>
            <div className="space-y-3">
              {activeBookings.map((b) => (
                <Link key={b.id} to={`/track/${b.id}`} className="block bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-green-200 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-xl">
                        {PET_EMOJIS[b.petSpecies] || '🐾'}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{b.petName}</p>
                        <p className="text-xs text-gray-500">com {b.driverName}</p>
                      </div>
                    </div>
                    <StatusBadge status={b.status} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      {b.origin}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin className="w-3 h-3 text-red-400" />
                      {b.destination}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                    <span className="text-xs text-gray-400">{new Date(b.scheduledAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span>
                    <div className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                      Acompanhar <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* My Pets */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black text-gray-900">Meus Pets</h2>
            <Link to="/my-pets" className="text-sm text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
              Ver todos <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {pets.slice(0, 4).map((pet) => (
              <div key={pet.id} className="flex-none bg-white rounded-2xl p-4 w-36 shadow-sm border border-gray-100 text-center hover:border-green-200 transition-all">
                <div className="text-4xl mb-2">{PET_EMOJIS[pet.species]}</div>
                <p className="font-bold text-gray-900 text-sm">{pet.name}</p>
                <p className="text-xs text-gray-400 capitalize">{pet.breed}</p>
                <p className="text-xs text-gray-300 mt-1">{pet.weight} kg</p>
              </div>
            ))}
            <Link to="/my-pets" className="flex-none bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-4 w-36 text-center flex flex-col items-center justify-center gap-2 hover:border-green-300 hover:bg-green-50 transition-all">
              <Plus className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-medium text-gray-400">Adicionar pet</span>
            </Link>
          </div>
        </section>

        {/* Recent trips */}
        {recentCompleted.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-gray-900">Viagens Recentes</h2>
              <Link to="/history" className="text-sm text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
                Ver histórico <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {recentCompleted.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl shrink-0">
                    {PET_EMOJIS[b.petSpecies]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-sm">{b.petName} → {b.destination.split('-')[0].trim()}</p>
                    <p className="text-xs text-gray-400">{new Date(b.scheduledAt).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-gray-900 text-sm">R$ {b.price.toFixed(2)}</p>
                    {b.rating && <div className="flex items-center gap-0.5 justify-end mt-0.5">{Array.from({ length: b.rating }).map((_, i) => <span key={i} className="text-yellow-400 text-xs">⭐</span>)}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {bookings.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma viagem ainda</h3>
            <p className="text-gray-500 mb-6 text-sm">Solicite seu primeiro transporte para o seu pet!</p>
            <Link to="/book" className="inline-flex items-center gap-2 bg-green-600 text-white font-bold px-6 py-3 rounded-2xl hover:bg-green-700 transition-all shadow-md">
              <TrendingUp className="w-4 h-4" /> Solicitar agora
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
