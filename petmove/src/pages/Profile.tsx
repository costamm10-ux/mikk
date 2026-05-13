import { useState } from 'react';
import { ChevronLeft, User, Mail, Phone, Bell, Shield, CreditCard, HelpCircle, LogOut, ChevronRight, CheckCircle, Edit2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const MENU_SECTIONS = [
    {
      title: 'Conta',
      items: [
        { icon: Bell, label: 'Notificações', desc: 'Alertas de viagem e promoções', to: '#' },
        { icon: CreditCard, label: 'Pagamentos', desc: 'Cartões e métodos de pagamento', to: '#' },
        { icon: Shield, label: 'Segurança', desc: 'Senha e autenticação', to: '#' },
      ],
    },
    {
      title: 'Suporte',
      items: [
        { icon: HelpCircle, label: 'Central de ajuda', desc: 'Perguntas frequentes', to: '#' },
        { icon: HelpCircle, label: 'Fale conosco', desc: 'Chat, e-mail e telefone', to: '#' },
        { icon: HelpCircle, label: 'Sobre o PetMove', desc: 'Versão 2.0.0', to: '#' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-black text-gray-900">Meu Perfil</h1>
        </div>

        {/* Avatar & info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-5">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-lg">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="font-black text-gray-900 text-xl">{user?.name}</h2>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {user?.role === 'driver' ? 'Motorista' : 'Tutor'}
                </span>
              </div>
              <p className="text-gray-500 text-sm">{user?.email}</p>
              <p className="text-xs text-gray-400 mt-0.5">Membro desde {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}</p>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="p-2 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          {saved && (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2.5 rounded-xl mb-4 text-sm">
              <CheckCircle className="w-4 h-4" /> Perfil atualizado com sucesso!
            </div>
          )}

          {editing ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Nome completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="email" value={user?.email || ''} disabled className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-100 text-sm bg-gray-50 text-gray-400 cursor-not-allowed" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Celular</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none" />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditing(false)} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm">Cancelar</button>
                <button onClick={handleSave} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl transition-all text-sm">Salvar</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Mail, label: 'E-mail', value: user?.email },
                { icon: Phone, label: 'Telefone', value: user?.phone || 'Não informado' },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <item.icon className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-xs text-gray-400 font-medium">{item.label}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 truncate">{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Menu sections */}
        {MENU_SECTIONS.map((section) => (
          <div key={section.title} className="mb-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-1">{section.title}</p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {section.items.map((item, idx) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${idx < section.items.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                  <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                    <item.icon className="w-4.5 h-4.5 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-4 rounded-2xl transition-colors mt-2"
        >
          <LogOut className="w-5 h-5" />
          Sair da conta
        </button>

        <p className="text-center text-xs text-gray-400 mt-5">PetMove v2.0.0 · © 2025</p>
      </div>
    </div>
  );
}
