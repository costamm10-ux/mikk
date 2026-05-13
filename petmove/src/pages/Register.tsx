import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PawPrint, Eye, EyeOff, Mail, Lock, User, Phone, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ROLES = [
  { value: 'owner', label: 'Sou tutor de pet', emoji: '🐾', desc: 'Quero solicitar transportes para meus animais' },
  { value: 'driver', label: 'Quero ser motorista', emoji: '🚗', desc: 'Quero oferecer transportes e ganhar dinheiro' },
];

export default function Register() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'owner' | 'driver'>(params.get('role') === 'driver' ? 'driver' : 'owner');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useApp();
  const navigate = useNavigate();

  const handleNext = () => {
    setError('');
    if (step === 1) { setStep(2); return; }
    if (!name || !email || !phone) { setError('Preencha todos os campos.'); return; }
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!password || password.length < 6) { setError('Senha deve ter ao menos 6 caracteres.'); return; }
    if (!terms) { setError('Aceite os termos para continuar.'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    register({ name, email, phone, role, password });
    setLoading(false);
    navigate('/dashboard');
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black text-gray-900">Pet<span className="text-green-600">Move</span></span>
          </Link>
          <h1 className="text-2xl font-black text-gray-900">Crie sua conta</h1>
          <p className="text-gray-500 mt-1.5 text-sm">Grátis para sempre no plano básico</p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                s < step ? 'bg-green-600 text-white' : s === step ? 'bg-green-600 text-white ring-4 ring-green-100' : 'bg-gray-200 text-gray-500'
              }`}>
                {s < step ? <CheckCircle className="w-4 h-4" /> : s}
              </div>
              {s < 3 && <div className={`h-1 flex-1 rounded-full transition-all ${s < step ? 'bg-green-500' : 'bg-gray-200'}`}></div>}
            </div>
          ))}
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-5 text-sm border border-red-100">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Qual é o seu perfil?</h2>
              <p className="text-sm text-gray-500 mb-5">Escolha como você vai usar o PetMove.</p>
              <div className="space-y-3">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setRole(r.value as 'owner' | 'driver')}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                      role === r.value ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{r.emoji}</span>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{r.label}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                      </div>
                      {role === r.value && <CheckCircle className="w-5 h-5 text-green-600 ml-auto shrink-0" />}
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={handleNext} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl transition-all mt-5 shadow-md">
                Continuar
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Seus dados</h2>
              <p className="text-sm text-gray-500 mb-5">Informe seus dados pessoais.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome completo</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Celular</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(11) 99999-9999" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm">Voltar</button>
                <button onClick={handleNext} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-md">Continuar</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Crie sua senha</h2>
              <p className="text-sm text-gray-500 mb-5">Mínimo de 6 caracteres.</p>
              <div className="relative mb-4">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {password && (
                <div className="mb-4">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${
                      password.length < 6 ? 'w-1/4 bg-red-400' : password.length < 10 ? 'w-2/3 bg-yellow-400' : 'w-full bg-green-500'
                    }`}></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{password.length < 6 ? 'Fraca' : password.length < 10 ? 'Média' : 'Forte'}</p>
                </div>
              )}

              <label className="flex items-start gap-3 cursor-pointer mb-5">
                <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 w-4 h-4 text-green-600 rounded" />
                <span className="text-xs text-gray-500 leading-relaxed">
                  Concordo com os <a href="#" className="text-green-600 font-medium">Termos de Uso</a> e a{' '}
                  <a href="#" className="text-green-600 font-medium">Política de Privacidade</a> do PetMove.
                </span>
              </label>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm">Voltar</button>
                <button type="submit" disabled={loading} className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-70 text-white font-bold py-3 rounded-xl transition-all shadow-md">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Criando...
                    </span>
                  ) : 'Criar Conta'}
                </button>
              </div>
            </form>
          )}

          <p className="text-center mt-5 text-sm text-gray-500">
            Já tem conta?{' '}
            <Link to="/login" className="text-green-600 font-bold hover:text-green-700">Entrar</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
