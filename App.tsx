
import React, { useState, useEffect } from 'react';
// Fix: Added ShieldCheck to the lucide-react imports
import { Menu, X, MessageCircle, Phone, MapPin, Instagram, Clock, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPECIALTIES, DOCTORS, UNITS, DIFFERENTIALS, LOGO_URL, HERO_BANNER_URL } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const LOGO_URL_local = "https://i.imgur.com/mGevGyl.jpeg";
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#home' },
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Nossa Equipe', href: '#equipe' },
    { label: 'Unidades', href: '#unidades' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={`#${LOGO_URL_local}`} alt="MeditagPlus Logo" className="w-10 h-10 object-contain" />
          <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-tealDark' : 'text-slate-800'}`}>MeditagPlus</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a key={item.label} href={item.href} className="text-slate-600 hover:text-turquoise font-medium transition-colors">
              {item.label}
            </a>
          ))}
          <a href="https://wa.me/5521999882029" target="_blank" rel="noopener noreferrer" className="bg-turquoise text-white px-6 py-2.5 rounded-full font-semibold hover:bg-tealDark transition-all shadow-lg hover:shadow-turquoise/30">
            Agende sua Consulta
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-800 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t"
          >
            <div className="flex flex-col p-6 gap-4">
              {menuItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-700 hover:text-turquoise py-2"
                >
                  {item.label}
                </a>
              ))}
              <a href="https://wa.me/5521999882029" className="bg-turquoise text-white text-center py-3 rounded-xl font-bold mt-2">
                Agendar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Background Decorations */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-cyanLight/10 -skew-x-12 transform origin-top translate-x-1/4 -z-10" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-turquoise/5 rounded-full blur-3xl -z-10" />

    <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-block bg-turquoise/10 text-turquoise px-4 py-1.5 rounded-full text-sm font-bold mb-6 tracking-wide">
          CUIDADO COMPLETO PARA VOCÊ
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
          Sua Saúde em <span className="text-turquoise">Primeiro Lugar</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
          Todo dia é dia de cuidar de você. Nossa equipe multidisciplinar está pronta para oferecer o melhor atendimento médico no Rio de Janeiro.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://wa.me/5521999882029" className="bg-turquoise text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-tealDark transition-all shadow-xl shadow-turquoise/20 flex items-center justify-center gap-2 group">
            Agendar Consulta
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#especialidades" className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center">
            Conhecer Especialidades
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
          <img src={HERO_BANNER_URL} alt="Hero Banner MeditagPlus" className="w-full h-auto" />
          <div className="absolute inset-0 bg-gradient-to-t from-tealDark/10 to-transparent pointer-events-none" />
        </div>
        {/* Floating badge */}
        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl z-20 hidden lg:block border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-2xl text-green-600">
              <ShieldCheck size={32} />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-lg">Cuidado Integral</p>
              <p className="text-slate-500 text-sm">Protocolos de excelência</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Specialties = () => (
  <section id="especialidades" className="py-24 bg-slate-50">
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Nossas Especialidades</h2>
        <p className="text-lg text-slate-600">Oferecemos atendimento em diversas áreas da medicina com especialistas dedicados e infraestrutura moderna.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SPECIALTIES.map((spec, index) => (
          <motion.div
            key={spec.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-2"
          >
            <div className="bg-slate-50 text-turquoise w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-turquoise group-hover:text-white transition-colors duration-300">
              {spec.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">{spec.title}</h3>
            <p className="text-slate-600 leading-relaxed">{spec.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Team = () => (
  <section id="equipe" className="py-24">
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Conheça Nossa Equipe Médica</h2>
        <p className="text-lg text-slate-600">Profissionais qualificados e altamente dedicados ao seu bem-estar integral.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {DOCTORS.map((doctor, index) => (
          <motion.div
            key={doctor.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
              <div className="mb-6 relative h-64 overflow-hidden rounded-[2rem]">
                <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-turquoise/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-center">
                <h4 className="text-xl font-bold text-slate-900 mb-1">{doctor.name}</h4>
                <p className="text-turquoise font-semibold mb-1">{doctor.specialty}</p>
                <p className="text-slate-400 text-sm mb-4">{doctor.crm}</p>
                <p className="text-slate-600 text-sm line-clamp-3 mb-6">{doctor.bio}</p>
                <a href="https://wa.me/5521999882029" className="block w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-turquoise hover:text-white transition-all">
                  Agendar com {doctor.name.split(' ')[1]}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const UnitsSection = () => (
  <section id="unidades" className="py-24 bg-slate-50">
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Nossas Unidades</h2>
        <p className="text-lg text-slate-600">Estamos localizados em pontos estratégicos do Rio de Janeiro para facilitar seu acesso à saúde de qualidade.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {UNITS.map((unit, index) => (
          <motion.div
            key={unit.id}
            initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100"
          >
            <div className="h-64 bg-slate-200">
               <iframe 
                src={unit.mapUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{unit.name}</h3>
                  <p className="bg-turquoise/10 text-turquoise px-3 py-1 rounded-lg text-sm font-bold inline-block">
                    {unit.specialtyHighlight}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a href={`tel:${unit.phone.replace(/\D/g,'')}`} className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-turquoise hover:text-white transition-all">
                    <Phone size={24} />
                  </a>
                  <a href={`https://wa.me/${unit.whatsapp}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-500 hover:text-white transition-all">
                    <MessageCircle size={24} />
                  </a>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <MapPin className="text-turquoise shrink-0" />
                  <p className="text-slate-600">{unit.address}</p>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-turquoise shrink-0" />
                  <p className="text-slate-600">{unit.phone}</p>
                </div>
                <div className="flex gap-4">
                  <MessageCircle className="text-turquoise shrink-0" />
                  <p className="text-slate-600">WhatsApp: <span className="font-semibold">{unit.whatsappDisplay}</span></p>
                </div>
              </div>

              <a href={`https://wa.me/${unit.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-center py-4 bg-turquoise text-white font-bold rounded-2xl shadow-lg hover:bg-tealDark transition-all">
                Falar com a Unidade
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const DifferentialsSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Por que escolher a MeditagPlus?</h2>
        <p className="text-lg text-slate-600">Nosso compromisso é com a excelência médica e o acolhimento de cada paciente.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {DIFFERENTIALS.map((diff, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="text-center p-8 bg-white rounded-[2.5rem] border border-slate-100 hover:shadow-lg transition-all"
          >
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-turquoise/10 rounded-3xl">
                {diff.icon}
              </div>
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">{diff.title}</h4>
            <p className="text-slate-600">{diff.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 container mx-auto px-4 md:px-8">
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-turquoise to-tealDark rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
      
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6 relative z-10">Agende sua consulta agora mesmo</h2>
      <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto relative z-10">
        Nossa equipe está pronta para cuidar de você com toda a atenção e competência que sua saúde merece.
      </p>
      
      <a 
        href="https://wa.me/5521999882029" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-white text-turquoise px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all shadow-2xl relative z-10 group"
      >
        <MessageCircle className="w-6 h-6" />
        Falar pelo WhatsApp
        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer id="contato" className="bg-slate-900 text-white pt-20 pb-10">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <img src="https://i.imgur.com/mGevGyl.jpeg" alt="MeditagPlus Logo" className="w-12 h-12 object-contain brightness-0 invert" />
            <span className="font-bold text-2xl">MeditagPlus</span>
          </div>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Sua clínica multidisciplinar de confiança no Rio de Janeiro. Oferecendo saúde de qualidade com atendimento humanizado.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com/meditagplus" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-turquoise transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://wa.me/5521999882029" className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-turquoise transition-colors">
              <MessageCircle size={24} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 text-turquoise uppercase tracking-wider">Navegação</h4>
          <ul className="space-y-4">
            {['Início', 'Especialidades', 'Nossa Equipe', 'Unidades', 'Contato'].map(item => (
              <li key={item}>
                <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-white transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 text-turquoise uppercase tracking-wider">Unidades RJ</h4>
          <ul className="space-y-6">
            <li className="flex gap-3">
              <MapPin size={20} className="text-turquoise shrink-0" />
              <div className="text-sm">
                <p className="font-bold mb-1">Barra da Tijuca</p>
                <p className="text-slate-400">Av. Armando Lombardi, 1000 - Bloco 2, Consultório 138/139</p>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin size={20} className="text-turquoise shrink-0" />
              <div className="text-sm">
                <p className="font-bold mb-1">São Cristóvão</p>
                <p className="text-slate-400">Rua São Luiz Gonzaga, 375</p>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 text-turquoise uppercase tracking-wider">Atendimento</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-slate-400">
              <Clock size={20} className="text-turquoise" />
              <span>Seg - Sex: 08:00 - 18:00</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <Phone size={20} className="text-turquoise" />
              <span>(21) 3078-1538 / 3149-3312</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <MessageCircle size={20} className="text-turquoise" />
              <span>(21) 99988-2029</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} MeditagPlus Serviços Médicos. Todos os direitos reservados. Desenvolvido com cuidado.</p>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <a 
    href="https://wa.me/5521999882029" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
  >
    <MessageCircle size={32} />
    <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 group-hover:ml-3 font-bold">
      Agende agora
    </span>
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <Team />
        <UnitsSection />
        <DifferentialsSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
