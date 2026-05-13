import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, ChevronLeft, ChevronRight, Star, Shield, Car, CheckCircle, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Driver } from '../types';

const PET_EMOJIS: Record<string, string> = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const MOCK_DRIVERS: Driver[] = [
  { id: 'd1', name: 'Carlos Mendes', avatar: '', rating: 4.98, totalTrips: 312, vehicle: 'Fiat Cronos 2023', plate: 'ABC-1D23', verified: true, specialties: ['Cães grandes', 'Emergências'], distance: 0.8, eta: 4, pricePerKm: 3.5 },
  { id: 'd2', name: 'Ana Lima', avatar: '', rating: 4.95, totalTrips: 189, vehicle: 'Honda Fit 2022', plate: 'XYZ-4E56', verified: true, specialties: ['Gatos', 'Animais ansiosos'], distance: 1.2, eta: 6, pricePerKm: 3.2 },
  { id: 'd3', name: 'Rafael Santos', avatar: '', rating: 4.87, totalTrips: 98, vehicle: 'VW Polo 2021', plate: 'DEF-7G89', verified: false, specialties: ['Pequeno porte'], distance: 2.1, eta: 9, pricePerKm: 2.9 },
];

const SERVICE_TYPES = [
  { id: 'vet', emoji: '🏥', label: 'Veterinário' },
  { id: 'grooming', emoji: '✂️', label: 'Banho e Tosa' },
  { id: 'hotel', emoji: '🏨', label: 'Hotel Pet' },
  { id: 'park', emoji: '🌳', label: 'Passeio' },
  { id: 'emergency', emoji: '🚨', label: 'Emergência' },
  { id: 'other', emoji: '📍', label: 'Outro' },
];

const STEPS = ['Pet e Serviço', 'Endereços', 'Motorista', 'Confirmar'];

export default function BookRide() {
  const { pets, addBooking } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [selectedPet, setSelectedPet] = useState(pets[0]?.id || '');
  const [serviceType, setServiceType] = useState('vet');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [asap, setAsap] = useState(true);
  const [notes, setNotes] = useState('');
  const [selectedDriver, setSelectedDriver] = useState(MOCK_DRIVERS[0].id);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const pet = pets.find((p) => p.id === selectedPet);
  const driver = MOCK_DRIVERS.find((d) => d.id === selectedDriver)!;
  const estimatedKm = 4.5;
  const price = driver ? (driver.pricePerKm * estimatedKm + 5).toFixed(2) : '0';

  const validate = (): boolean => {
    setError('');
    if (step === 0 && !selectedPet) { setError('Selecione um pet.'); return false; }
    if (step === 1) {
      if (!origin.trim()) { setError('Informe o endereço de origem.'); return false; }
      if (!destination.trim()) { setError('Informe o endereço de destino.'); return false; }
      if (!asap && (!date || !time)) { setError('Informe data e hora para agendamento.'); return false; }
    }
    return true;
  };

  const handleNext = () => {
    if (!validate()) return;
    setStep((s) => Math.min(s + 1, 3));
  };

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const scheduledAt = asap ? new Date().toISOString() : new Date(`${date}T${time}`).toISOString();
    const id = addBooking({
      petId: selectedPet,
      petName: pet?.name || '',
      petSpecies: pet?.species || 'dog',
      driverId: driver.id,
      driverName: driver.name,
      driverAvatar: '',
      origin,
      destination,
      scheduledAt,
      status: 'confirmed',
      price: Number(price),
      distance: estimatedKm,
      notes,
    });
    setLoading(false);
    navigate(`/track/${id}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => step > 0 ? setStep((s) => s - 1) : navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900">Solicitar Transporte</h1>
            <p className="text-sm text-gray-500">Etapa {step + 1} de 4</p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex gap-1.5 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-green-500' : 'bg-gray-200'}`}></div>
              <p className={`text-xs mt-1 font-medium ${i === step ? 'text-green-600' : 'text-gray-400'}`}>{s}</p>
            </div>
          ))}
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-5 text-sm border border-red-100">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}

        {/* Step 0: Pet & Service */}
        {step === 0 && (
          <div className="animate-fade-in">
            <h2 className="font-bold text-gray-900 mb-4">Qual pet vai viajar?</h2>
            {pets.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 mb-3">Nenhum pet cadastrado.</p>
                <button onClick={() => navigate('/my-pets')} className="text-green-600 font-semibold text-sm">Cadastrar pet →</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 mb-6">
                {pets.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPet(p.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${selectedPet === p.id ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                  >
                    <span className="text-3xl block mb-2">{PET_EMOJIS[p.species]}</span>
                    <p className="font-bold text-gray-900 text-sm">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.breed} · {p.weight}kg</p>
                    {selectedPet === p.id && <CheckCircle className="w-4 h-4 text-green-600 mt-2" />}
                  </button>
                ))}
              </div>
            )}

            <h2 className="font-bold text-gray-900 mb-4">Tipo de serviço</h2>
            <div className="grid grid-cols-3 gap-3">
              {SERVICE_TYPES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setServiceType(s.id)}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${serviceType === s.id ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <span className="text-2xl block mb-1">{s.emoji}</span>
                  <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Addresses */}
        {step === 1 && (
          <div className="animate-fade-in space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Endereço de origem</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="Rua das Flores, 123 - Moema"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Endereço de destino</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Clínica VetCare - Ibirapuera"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Quando?</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAsap(true)}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${asap ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <Clock className="w-5 h-5 text-green-600 mx-auto mb-1" />
                  <p className="text-sm font-semibold text-gray-700">Agora</p>
                  <p className="text-xs text-gray-400">~10 min</p>
                </button>
                <button
                  onClick={() => setAsap(false)}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${!asap ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <Clock className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-sm font-semibold text-gray-700">Agendar</p>
                  <p className="text-xs text-gray-400">Escolher hora</p>
                </button>
              </div>

              {!asap && (
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="py-3 px-4 rounded-xl border border-gray-200 text-sm focus:border-green-500 outline-none bg-white" />
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="py-3 px-4 rounded-xl border border-gray-200 text-sm focus:border-green-500 outline-none bg-white" />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Observações (opcional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Pet com medo de barulho, usar caixa de transporte..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none resize-none bg-white"
              />
            </div>
          </div>
        )}

        {/* Step 2: Driver */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="font-bold text-gray-900 mb-4">Escolha o motorista</h2>
            <div className="space-y-3">
              {MOCK_DRIVERS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDriver(d.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${selectedDriver === d.id ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center text-white font-black text-lg shrink-0">
                      {d.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-gray-900 text-sm">{d.name}</p>
                        {d.verified && <Shield className="w-4 h-4 text-blue-500" />}
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-semibold text-gray-700">{d.rating}</span>
                        </div>
                        <span className="text-xs text-gray-400">{d.totalTrips} viagens</span>
                        <span className="text-xs text-gray-400">{d.distance} km</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{d.vehicle} · {d.plate}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-green-600 text-sm">R$ {(d.pricePerKm * estimatedKm + 5).toFixed(2)}</p>
                      <p className="text-xs text-gray-400">{d.eta} min</p>
                    </div>
                  </div>
                  {d.specialties.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {d.specialties.map((s) => (
                        <span key={s} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="font-bold text-gray-900 mb-4">Confirmar pedido</h2>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4 mb-5">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-50">
                <span className="text-3xl">{PET_EMOJIS[pet?.species || 'dog']}</span>
                <div>
                  <p className="font-bold text-gray-900">{pet?.name}</p>
                  <p className="text-sm text-gray-500">{pet?.breed} · {pet?.weight}kg</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-400">Origem</p>
                    <p className="text-sm font-medium text-gray-900">{origin}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Destino</p>
                    <p className="text-sm font-medium text-gray-900">{destination}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Horário</p>
                    <p className="text-sm font-medium text-gray-900">{asap ? 'Agora (estimativa: ~10 min)' : `${date} às ${time}`}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center font-black text-green-700">
                  {driver.name[0]}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{driver.name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-500">{driver.rating} · {driver.vehicle}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-2xl text-gray-900">R$ {price}</p>
                  <p className="text-xs text-gray-400">~{estimatedKm} km</p>
                </div>
              </div>

              {notes && (
                <div className="pt-3 border-t border-gray-50">
                  <p className="text-xs text-gray-400 mb-1">Observações</p>
                  <p className="text-sm text-gray-600 italic">"{notes}"</p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-3 rounded-xl text-sm mb-5">
              <Car className="w-4 h-4 shrink-0" />
              <span>Pagamento processado após a conclusão da viagem.</span>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button onClick={() => setStep((s) => s - 1)} className="flex-1 py-3.5 border border-gray-200 text-gray-600 rounded-2xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Voltar
            </button>
          )}
          {step < 3 ? (
            <button onClick={handleNext} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2">
              Continuar <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleConfirm} disabled={loading} className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-70 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Confirmando...
                </span>
              ) : '✓ Confirmar pedido'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
