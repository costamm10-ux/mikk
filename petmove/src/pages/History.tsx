import { useState } from 'react';
import { ChevronLeft, MapPin, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Booking } from '../types';
import StatusBadge from '../components/StatusBadge';
import StarRating from '../components/StarRating';

const PET_EMOJIS: Record<string, string> = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const FILTER_OPTIONS: { label: string; value: Booking['status'] | 'all' }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Concluídas', value: 'completed' },
  { label: 'Em andamento', value: 'in_progress' },
  { label: 'Confirmadas', value: 'confirmed' },
  { label: 'Canceladas', value: 'cancelled' },
];

export default function History() {
  const { bookings } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Booking['status'] | 'all'>('all');

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  const sorted = [...filtered].sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());

  const totalSpent = bookings.filter((b) => b.status === 'completed').reduce((s, b) => s + b.price, 0);
  const avgRating = bookings.filter((b) => b.rating).reduce((s, b, _, arr) => s + (b.rating || 0) / arr.length, 0);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900">Histórico</h1>
            <p className="text-sm text-gray-500">{bookings.length} viagens no total</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-black text-green-600">{bookings.filter((b) => b.status === 'completed').length}</p>
            <p className="text-xs text-gray-500 mt-0.5">Concluídas</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-black text-gray-900">R${totalSpent.toFixed(0)}</p>
            <p className="text-xs text-gray-500 mt-0.5">Total gasto</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-black text-yellow-500">{avgRating.toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-0.5">Avaliação média</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          <Filter className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === opt.value ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Trips */}
        {sorted.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
            <div className="text-4xl mb-2">🗂️</div>
            <p className="text-gray-500 text-sm">Nenhuma viagem encontrada.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map((booking) => (
              <div key={booking.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-green-100 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl">
                      {PET_EMOJIS[booking.petSpecies]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{booking.petName}</p>
                      <p className="text-xs text-gray-400">com {booking.driverName}</p>
                    </div>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-2 h-2 rounded-full bg-green-400 shrink-0"></div>
                    <span className="truncate">{booking.origin}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3 text-red-400 shrink-0" />
                    <span className="truncate">{booking.destination}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <div>
                    <p className="text-xs text-gray-400">
                      {new Date(booking.scheduledAt).toLocaleDateString('pt-BR', { dateStyle: 'medium' })}
                      {' · '}
                      {new Date(booking.scheduledAt).toLocaleTimeString('pt-BR', { timeStyle: 'short' })}
                    </p>
                    {booking.rating ? (
                      <div className="mt-1">
                        <StarRating rating={booking.rating} size="sm" />
                      </div>
                    ) : booking.status === 'completed' && (
                      <p className="text-xs text-orange-500 font-medium mt-0.5">Sem avaliação</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900">R$ {booking.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-400">{booking.distance} km</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
