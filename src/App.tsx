import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  CalendarDays, 
  CheckCircle2, 
  Hammer, 
  HardHat, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Users,
  Menu,
  X,
  Gift,
  Truck
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Paslaugos', href: '#services' },
    { name: 'Procesas', href: '#process' },
    { name: 'Apie mus', href: '#about' },
    { name: 'Kontaktai', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-2">
              {/* Placeholder for 2018 Logo */}
              <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-secondary">UAB ARANA</span>
            </a>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-gray-600 hover:text-primary transition-colors font-medium text-sm uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-primary hover:bg-red-800 text-white px-6 py-2.5 rounded-sm font-medium transition-colors"
            >
              Susisiekite
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="block w-full text-center mt-4 bg-primary text-white px-6 py-3 rounded-sm font-medium"
              onClick={() => setIsOpen(false)}
            >
              Susisiekite
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-secondary text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=1920" 
          alt="Statybų aikštelė ir stogų įrengimas" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-sm font-medium tracking-wide text-gray-200">NUO 2007 M.</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Profesionalūs <br/>
            <span className="text-primary">statybos</span> ir <br/>
            renginių sprendimai.
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
            UAB ARANA – kokybė, modernios technologijos ir griežtas terminų laikymasis. Nuo sutapdintų stogų įrengimo iki didelio masto mugių organizavimo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-red-800 text-white px-8 py-4 rounded-sm font-semibold text-lg transition-all"
            >
              Susisiekite dabar
              <ArrowRight size={20} />
            </a>
            <a 
              href="#services" 
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-sm font-semibold text-lg transition-all backdrop-blur-sm"
            >
              Mūsų paslaugos
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ValueProp = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-secondary mb-6">
              Kodėl verta <br/>
              <span className="text-primary">rinktis mus?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Statybų ir renginių sektoriuje didžiausios rizikos yra nekokybiškas darbas ir viršytas biudžetas. Mes sprendžiame šias problemas taikydami aukščiausius kokybės standartus ir profesionalią kiekvieno etapo priežiūrą.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-primary">
              <p className="text-gray-800 font-medium italic">
                "Mūsų tikslas – kokybiškas ir savalaikis įsipareigojimų vykdymas, neviršijant projektui skirtų išlaidų."
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {[
              { icon: ShieldCheck, title: "Aukščiausi standartai", desc: "Griežta kokybės kontrolė kiekviename objekte." },
              { icon: Clock, title: "Laiku atlikti darbai", desc: "Griežtas projektų terminų laikymasis." },
              { icon: Building2, title: "Modernios technologijos", desc: "Pažangios medžiagos ir metodikos." },
              { icon: Users, title: "Profesionali priežiūra", desc: "Ekspertų priežiūra visuose etapuose." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-base p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-red-50 text-primary rounded-lg flex items-center justify-center mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-bold text-secondary mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Mūsų paslaugos</h2>
          <p className="text-lg text-gray-600">
            Techninis tikslumas ir sklandus įgyvendinimas dviejose specializuotose srityse.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Construction Services */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl bg-secondary text-white"
          >
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356f27?auto=format&fit=crop&q=80&w=800" 
                alt="Sutapdintų stogų įrengimas" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-30 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-10 h-full flex flex-col justify-end min-h-[500px]">
              <div className="mb-auto">
                <div className="w-14 h-14 bg-primary flex items-center justify-center rounded-sm mb-6">
                  <HardHat size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2">Statybos darbai</h3>
                <p className="text-gray-300 font-medium tracking-wide uppercase text-sm mb-8">Pagrindinė kompetencija</p>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Sutapdintų stogų įrengimas",
                  "Pastatų remontas ir rekonstrukcija",
                  "Profesionali darbų priežiūra"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Event Management */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-xl shadow-gray-200/50"
          >
            <div className="p-10 h-full flex flex-col min-h-[500px]">
              <div className="mb-auto">
                <div className="w-14 h-14 bg-red-50 flex items-center justify-center rounded-sm mb-6">
                  <CalendarDays size={32} className="text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-secondary mb-2">Renginių organizavimas</h3>
                <p className="text-gray-500 font-medium tracking-wide uppercase text-sm mb-8">Logistika ir valdymas</p>
              </div>
              
              <ul className="space-y-4">
                {[
                  { text: "Edukaciniai projektai ir mugės", icon: Users },
                  { text: "Renginių aptarnavimas ir logistika", icon: Truck },
                  { text: "Suvenyrai ir dovanos verslui", icon: Gift }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="text-primary" size={14} />
                    </div>
                    <span className="text-gray-700 font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-600">
                  Nuo didelio masto viešųjų mugių iki kruopščiai suplanuotų verslo renginių – mūsų logistika užtikrina nepriekaištingą patirtį.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section id="about" className="py-20 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Kodėl mes?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Sėkminga veikla sutapdintų stogų dengimo srityje visoje šalyje leido mums praplėsti paslaugų spektrą. Šiandien mes esame patikimas partneris tiek statybose, tiek organizuojant muges ar edukacinius projektus.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Sėkminga veikla visoje Lietuvoje nuo 2007 metų.",
                "Moderniausios technologijos ir medžiagos.",
                "Maksimalus kliento lūkesčių patenkinimas."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                  <span className="text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Metų patirtis</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Lietuvos aprėptis</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800" 
                alt="UAB Arana komanda" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-48 h-48 border-2 border-white/10 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Konsultacija",
      desc: "Išgryniname jūsų poreikius ir projekto apimtį."
    },
    {
      num: "02",
      title: "Planavimas",
      desc: "Parengiame tikslų planą, laikydamiesi kokybės standartų."
    },
    {
      num: "03",
      title: "Vykdymas",
      desc: "Profesionalus darbų atlikimas naudojant modernią įrangą."
    },
    {
      num: "04",
      title: "Rezultatas",
      desc: "Kokybiškai užbaigtas projektas ir garantinis užtikrinimas."
    }
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Eiga</h2>
          <p className="text-lg text-gray-600">
            Patikrinta keturių žingsnių metodika, užtikrinanti meistriškumą nuo pradžios iki pabaigos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-[2px] bg-gray-100"></div>
              )}
              
              <div className="relative z-10">
                <div className="text-5xl font-black text-gray-100 mb-6 font-mono">{step.num}</div>
                <h3 className="text-xl font-bold text-secondary mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden">
          <div className="grid lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2 bg-secondary text-white p-12 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-4">Pradėkime jūsų projektą šiandien</h2>
                <p className="text-gray-400 mb-12">
                  Susisiekite su mumis aptarti jūsų statybos ar renginių organizavimo poreikius. Esame pasiruošę padėti.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Telefonai</p>
                      <p className="font-medium text-lg">+370 698 89245</p>
                      <p className="font-medium text-lg">+370 699 15951</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">El. paštas</p>
                      <p className="font-medium text-lg">info@arana.lt</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Registracija</p>
                      <p className="font-medium text-lg">Kauno rajonas</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-16">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-sm">
                  <span className="text-white font-bold text-2xl">A</span>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:col-span-3 p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Vardas</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="Jūsų vardas"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">El. paštas</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="el.pastas@pavyzdys.lt"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Telefonas</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      placeholder="+370 600 00000"
                    />
                  </div>
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">Paslaugos tipas</label>
                    <select 
                      id="projectType" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                    >
                      <option value="">Pasirinkite paslaugą...</option>
                      <option value="statyba">Statyba / Sutapdinti stogai</option>
                      <option value="renginiai">Renginių organizavimas</option>
                      <option value="kita">Kita</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Žinutė</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                    placeholder="Papasakokite apie savo projektą..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-red-800 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  Siųsti žinutę
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">UAB ARANA</span>
          </div>
          
          <div className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} UAB ARANA. Visos teisės saugomos. <br className="md:hidden" />
            <span className="hidden md:inline"> | </span>
            Statybos darbai ir renginių organizavimas.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-base text-secondary font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <Services />
        <SocialProof />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

