import { Link } from 'react-router-dom';
import { Shield, Clock, MapPin, Star, ArrowRight, CheckCircle, Phone, ChevronRight } from 'lucide-react';
import Footer from '../components/Footer';

const FEATURES = [
  { icon: Shield, title: 'Motoristas Verificados', desc: 'Todos passam por checagem de antecedentes, treinamento especializado em manejo animal e seguro de responsabilidade civil.' },
  { icon: Clock, title: 'Agendamento Flexível', desc: 'Solicite agora ou agende com antecedência. Disponível 7 dias por semana, incluindo finais de semana e feriados.' },
  { icon: MapPin, title: 'Rastreamento em Tempo Real', desc: 'Acompanhe cada etapa da viagem pelo app. Receba notificações e veja exatamente onde seu pet está.' },
  { icon: Star, title: 'Alta Avaliação', desc: 'Mais de 98% de satisfação. Motoristas avaliados pelos tutores após cada viagem para garantir qualidade.' },
];

const SERVICES = [
  { emoji: '🏥', name: 'Consulta Veterinária', desc: 'Transporte seguro de e para clínicas e hospitais veterinários.', price: 'A partir de R$ 25' },
  { emoji: '✂️', name: 'Banho e Tosa', desc: 'Leve seu pet ao petshop sem estresse, com conforto e segurança.', price: 'A partir de R$ 22' },
  { emoji: '🏨', name: 'Hotel para Pets', desc: 'Check-in e check-out em hotéis e hospedagens para animais.', price: 'A partir de R$ 30' },
  { emoji: '🌳', name: 'Passeio no Parque', desc: 'Seu pet merece aventuras. Leve-o ao parque com um motorista de confiança.', price: 'A partir de R$ 28' },
  { emoji: '🚨', name: 'Emergências', desc: 'Atendimento prioritário para urgências veterinárias 24h.', price: 'A partir de R$ 45' },
  { emoji: '🎓', name: 'Adestramento', desc: 'Transporte para sessões de adestramento e socialização.', price: 'A partir de R$ 25' },
];

const STEPS = [
  { n: '1', title: 'Cadastre seu pet', desc: 'Adicione as informações do seu animal: espécie, raça, peso e necessidades especiais.' },
  { n: '2', title: 'Solicite o transporte', desc: 'Informe origem, destino e horário. Escolha o motorista disponível com melhor avaliação.' },
  { n: '3', title: 'Acompanhe em tempo real', desc: 'Veja o motorista se aproximar e acompanhe a rota completa pelo mapa.' },
  { n: '4', title: 'Receba com segurança', desc: 'Seja notificado na chegada e avalie o serviço para ajudar a comunidade.' },
];

const TESTIMONIALS = [
  { name: 'Ana Paula', city: 'São Paulo, SP', rating: 5, text: 'Minha gatinha Mel chegou ao veterinário super tranquila. O motorista foi incrível, muito cuidadoso e atencioso. Recomendo demais!', pet: '🐱 Mel, Persa' },
  { name: 'Roberto Silva', city: 'Campinas, SP', rating: 5, text: 'Uso o PetMove toda semana para levar meu Golden ao adestrador. A pontualidade e o cuidado com o Rex são impecáveis!', pet: '🐶 Rex, Golden Retriever' },
  { name: 'Juliana Costa', city: 'São Paulo, SP', rating: 5, text: 'Tive uma emergência às 2h da manhã com meu cachorro. Em 20 minutos o motorista estava aqui. Salvou a vida do meu bichinho!', pet: '🐶 Thor, Labrador' },
];

const PLANS = [
  { name: 'Básico', price: 'Gratuito', features: ['3 viagens/mês', 'Rastreamento básico', 'Suporte por chat', '1 pet cadastrado'], cta: 'Criar conta grátis', highlight: false },
  { name: 'Premium', price: 'R$ 39,90/mês', features: ['Viagens ilimitadas', 'Rastreamento em tempo real', 'Suporte prioritário 24h', 'Até 5 pets cadastrados', '10% de desconto por viagem', 'Histórico completo'], cta: 'Assinar Premium', highlight: true },
  { name: 'Família', price: 'R$ 69,90/mês', features: ['Viagens ilimitadas', 'Rastreamento em tempo real', 'Suporte dedicado 24h', 'Pets ilimitados', '15% de desconto por viagem', 'Relatórios de saúde', 'Seguro de viagem incluso'], cta: 'Assinar Família', highlight: false },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="gradient-hero min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-green-500/30">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Disponível em São Paulo e região
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                Transporte seguro
                <br />
                <span className="text-gradient">para o seu pet</span>
                <br />
                com amor 🐾
              </h1>
              <p className="text-lg text-green-100 leading-relaxed mb-8 max-w-lg">
                Motoristas verificados, veículos adaptados e rastreamento em tempo real. Seu animal merece o melhor cuidado no caminho.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/register"
                  className="flex items-center justify-center gap-2 bg-white text-green-700 font-bold px-8 py-4 rounded-2xl text-lg shadow-xl hover:shadow-2xl hover:bg-green-50 transition-all group"
                >
                  Começar Grátis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:bg-white/10 transition-all"
                >
                  Já tenho conta
                </Link>
              </div>
              <div className="flex flex-wrap gap-6">
                {['+ 10.000 viagens', '+ 500 motoristas', '98% satisfação'].map((stat) => (
                  <div key={stat} className="flex items-center gap-2 text-green-200">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium">{stat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero illustration */}
            <div className="relative flex justify-center animate-float">
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-green-400/30 to-green-600/20 rounded-3xl border border-white/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🐕</div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/30">
                      <div className="flex items-center gap-2 text-white font-semibold text-sm">
                        <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                        Em andamento • 3 min
                      </div>
                      <p className="text-green-100 text-xs mt-1">Buddy → Clínica VetCare</p>
                    </div>
                  </div>
                </div>

                {/* Floating cards */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-xl animate-fade-in">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-lg">⭐</div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">4.98</p>
                      <p className="text-xs text-gray-500">Motorista</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-xs font-bold text-gray-900">Rota traçada</p>
                      <p className="text-xs text-gray-500">4.2 km • ~12 min</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white" id="servicos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Por que escolher o <span className="text-gradient">PetMove</span>?
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Desenvolvemos cada detalhe pensando na segurança e bem-estar do seu animal.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="group p-6 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all bg-white">
                <div className="w-12 h-12 bg-green-50 group-hover:bg-green-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <f.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Nossos Serviços</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              De consultas veterinárias a passeios, cobrimos todas as necessidades do seu pet.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.name} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all cursor-pointer">
                <div className="text-4xl mb-4">{s.emoji}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{s.name}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{s.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-semibold text-sm">{s.price}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white" id="como-funciona">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Como funciona?</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Em menos de 2 minutos você já tem um motorista a caminho.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-green-200 via-green-400 to-green-200"></div>
            {STEPS.map((step) => (
              <div key={step.n} className="text-center relative">
                <div className="w-14 h-14 bg-green-600 text-white font-black text-xl rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-200">
                  {step.n}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">O que dizem nossos clientes</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Mais de 10.000 tutores confiam no PetMove todo mês.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-green-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">{t.pet.split(' ')[0]}</div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.city} · {t.pet}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white" id="precos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Planos para cada família</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Cancele quando quiser. Sem taxa de adesão.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 border-2 relative transition-all ${
                plan.highlight
                  ? 'border-green-500 bg-green-600 text-white shadow-2xl shadow-green-200 scale-105'
                  : 'border-gray-100 bg-white hover:border-green-200 hover:shadow-lg'
              }`}>
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    MAIS POPULAR
                  </div>
                )}
                <h3 className={`font-black text-xl mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-3xl font-black mb-6 ${plan.highlight ? 'text-green-100' : 'text-green-600'}`}>{plan.price}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`w-4 h-4 shrink-0 ${plan.highlight ? 'text-green-300' : 'text-green-500'}`} />
                      <span className={plan.highlight ? 'text-green-100' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`block text-center font-bold py-3 rounded-xl transition-all ${
                    plan.highlight
                      ? 'bg-white text-green-600 hover:bg-green-50'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6">🚗</div>
          <h2 className="text-4xl font-black text-white mb-4">Seja um motorista PetMove</h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Ame animais? Ganhe dinheiro extra transportando pets. Horários flexíveis, renda extra garantida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register?role=driver" className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg">
              Quero ser motorista
            </Link>
            <a href="#" className="flex items-center gap-2 text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-2xl border border-gray-700 hover:border-gray-500 transition-all">
              <Phone className="w-5 h-5" />
              Falar com equipe
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
