import { useState } from 'react';
import { ChevronLeft, Plus, Trash2, X, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Pet } from '../types';

const PET_EMOJIS: Record<string, string> = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', other: '🐾' };

const SPECIES_OPTIONS = [
  { value: 'dog', label: 'Cão', emoji: '🐶' },
  { value: 'cat', label: 'Gato', emoji: '🐱' },
  { value: 'bird', label: 'Pássaro', emoji: '🐦' },
  { value: 'rabbit', label: 'Coelho', emoji: '🐰' },
  { value: 'other', label: 'Outro', emoji: '🐾' },
];

const BREEDS: Record<string, string[]> = {
  dog: ['Golden Retriever', 'Labrador', 'Bulldog Francês', 'Poodle', 'Yorkshire', 'Shih Tzu', 'Pastor Alemão', 'Outro'],
  cat: ['Persa', 'Siamês', 'Maine Coon', 'British Shorthair', 'Ragdoll', 'SRD (Vira-lata)', 'Outro'],
  bird: ['Calopsita', 'Periquito', 'Canário', 'Agapornis', 'Papagaio', 'Outro'],
  rabbit: ['Holandês Anão', 'Lion Head', 'Rex', 'Angora', 'Outro'],
  other: ['Hamster', 'Porquinho-da-índia', 'Réptil', 'Peixe', 'Outro'],
};

interface PetForm {
  name: string;
  species: Pet['species'];
  breed: string;
  age: string;
  weight: string;
  notes: string;
}

const defaultForm: PetForm = { name: '', species: 'dog', breed: '', age: '', weight: '', notes: '' };

export default function MyPets() {
  const { pets, addPet, removePet } = useApp();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<PetForm>(defaultForm);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleAdd = () => {
    setError('');
    if (!form.name.trim()) { setError('Nome do pet é obrigatório.'); return; }
    if (!form.breed) { setError('Selecione a raça.'); return; }
    if (!form.age || isNaN(Number(form.age))) { setError('Informe a idade.'); return; }
    if (!form.weight || isNaN(Number(form.weight))) { setError('Informe o peso.'); return; }

    addPet({
      name: form.name.trim(),
      species: form.species,
      breed: form.breed,
      age: Number(form.age),
      weight: Number(form.weight),
      notes: form.notes,
    });
    setForm(defaultForm);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-black text-gray-900">Meus Pets</h1>
              <p className="text-sm text-gray-500">{pets.length} pet{pets.length !== 1 ? 's' : ''} cadastrado{pets.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={() => { setShowForm(true); setError(''); setForm(defaultForm); }}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all shadow-md"
          >
            <Plus className="w-4 h-4" /> Adicionar
          </button>
        </div>

        {/* Add form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-gray-900">Novo Pet</h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm border border-red-100">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            <div className="space-y-4">
              {/* Species */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Espécie</label>
                <div className="grid grid-cols-5 gap-2">
                  {SPECIES_OPTIONS.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setForm((f) => ({ ...f, species: s.value as Pet['species'], breed: '' }))}
                      className={`py-2 rounded-xl border-2 text-center transition-all ${form.species === s.value ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <span className="text-xl block">{s.emoji}</span>
                      <span className="text-xs text-gray-600 font-medium">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Ex: Buddy"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Raça *</label>
                  <select
                    value={form.breed}
                    onChange={(e) => setForm((f) => ({ ...f, breed: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none bg-white"
                  >
                    <option value="">Selecionar</option>
                    {(BREEDS[form.species] || []).map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Idade (anos) *</label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={form.age}
                    onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
                    placeholder="Ex: 3"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Peso (kg) *</label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={form.weight}
                    onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
                    placeholder="Ex: 8.5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Observações especiais</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Ex: Ansioso em viagens, precisa de caixa de transporte..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowForm(false)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm">Cancelar</button>
                <button onClick={handleAdd} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-md">Salvar Pet</button>
              </div>
            </div>
          </div>
        )}

        {/* Pets list */}
        {pets.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
            <div className="text-5xl mb-3">🐾</div>
            <h3 className="font-bold text-gray-900 mb-2">Nenhum pet ainda</h3>
            <p className="text-gray-500 text-sm mb-5">Adicione seus animais para facilitar os agendamentos.</p>
            <button onClick={() => setShowForm(true)} className="bg-green-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-700 transition-all">
              Adicionar meu pet
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {pets.map((pet) => (
              <div key={pet.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-green-100 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl flex items-center justify-center text-4xl shrink-0">
                    {PET_EMOJIS[pet.species]}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-gray-900 text-lg">{pet.name}</h3>
                    <p className="text-sm text-gray-500">{pet.breed}</p>
                    <div className="flex gap-3 mt-1.5">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{pet.age} ano{pet.age !== 1 ? 's' : ''}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{pet.weight} kg</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full capitalize">{SPECIES_OPTIONS.find((s) => s.value === pet.species)?.label}</span>
                    </div>
                    {pet.notes && <p className="text-xs text-gray-400 mt-1.5 italic">📝 {pet.notes}</p>}
                  </div>
                  <button
                    onClick={() => setDeleteId(pet.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete confirm */}
        {deleteId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">⚠️</div>
                <h3 className="font-black text-gray-900">Remover pet?</h3>
                <p className="text-sm text-gray-500 mt-1">Esta ação não pode ser desfeita.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 text-sm">Cancelar</button>
                <button
                  onClick={() => { removePet(deleteId); setDeleteId(null); }}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-sm"
                >
                  Remover
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
