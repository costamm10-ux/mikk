import { Link } from 'react-router-dom';
import { PawPrint, AtSign, Heart, Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Pet<span className="text-green-400">Move</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Transporte seguro, confortável e especializado para o seu pet. Motoristas verificados, rastreamento em tempo real.
            </p>
            <div className="flex gap-3">
              {[AtSign, Heart, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2.5">
              {['Transporte ao Veterinário', 'Banho e Tosa', 'Hotel para Pets', 'Passeios', 'Emergências'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Sobre Nós' },
                { to: '/', label: 'Seja um Motorista' },
                { to: '/', label: 'Blog' },
                { to: '/', label: 'Carreiras' },
                { to: '/', label: 'Imprensa' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-gray-400 hover:text-green-400 transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-green-500 shrink-0" />
                contato@petmove.com.br
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-green-500 shrink-0" />
                (11) 4000-0000
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-green-500 shrink-0" />
                São Paulo, SP — Brasil
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-xs text-gray-500 mb-2">Disponível para download:</p>
              <div className="flex gap-2">
                <a href="#" className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                  <span className="text-xs font-medium text-white">App Store</span>
                </a>
                <a href="#" className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors">
                  <span className="text-xs font-medium text-white">Google Play</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© 2025 PetMove. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacidade</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Termos de Uso</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
