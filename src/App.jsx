import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ArrowUpRight, Monitor, Smartphone, Layout, 
  Search, Video, Users, Mail, ShoppingCart, PenTool, 
  MessageSquare, Share2, Award, ArrowRight, CheckCircle2,
  Facebook, Twitter, Instagram, Linkedin, Globe,
  Box, Triangle, Hexagon, Circle, Layers, MoveRight, 
  Plus, MapPin, Phone
} from 'lucide-react';
import './App.css';

/* --- CSS for Custom Animations & Fonts --- */
const customStyles = `
  /* 1. Import Google Fonts: Outfit (Headings) & Plus Jakarta Sans (Body) */
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  /* 2. Apply Fonts Globally */
  :root {
    --font-heading: 'Outfit', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
  }

  body {
    font-family: var(--font-body);
  }

  h1, h2, h3, h4, h5, h6, button, .brand-font {
    font-family: var(--font-heading);
  }

  /* 3. Existing Animations */
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee {
    animation: marquee 40s linear infinite;
  }
  .grid-bg {
    background-size: 60px 60px;
    background-image: linear-gradient(to right, #f1f5f9 1px, transparent 1px),
                      linear-gradient(to bottom, #f1f5f9 1px, transparent 1px);
  }
  
  /* Smooth Fade Up Animation */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up {
    animation: fadeUp 0.8s ease-out forwards;
  }
`;

/* --- Data Constants --- */

const HERO_SLIDES = [
  {
    id: "01",
    title: "Creative & Stunning Designs",
    subtitle: "We develop powerful, flawless and highly-scalable websites.",
    tag: "Development"
  },
  {
    id: "02",
    title: "Proper Designs for Business",
    subtitle: "We cater e-commerce businesses with eCommerce solutions.",
    tag: "eCommerce"
  },
  {
    id: "03",
    title: "Get More Exposure",
    subtitle: "We help businesses to build a powerful Online Brand through Online Marketing.",
    tag: "Marketing"
  },
  {
    id: "04",
    title: "Innovative & Interactive",
    subtitle: "We design enchanting, appealing graphics and user-friendly web pages.",
    tag: "UI/UX"
  }
];

const SERVICES = [
  { title: "Web Design", desc: "Fully customized web design and development to give you complete control over the world's most popular CMS platform.", icon: Monitor },
  { title: "App Development", desc: "Custom-built content management systems that are ideal for your company. Our team has the knowledge to create any solution.", icon: Smartphone },
  { title: "UI/UX Design", desc: "Best user experience strategy that responds to environment and user behavior, providing an optimized browsing experience.", icon: Layout },
  { title: "Search Engine Optimization", desc: "We help your business rank on Google to drive sales. Our approach ensures you outrank your competitors.", icon: Search },
  { title: "Video Production", desc: "Bring your ideas to life with cutting-edge video production, professionally delivered to engage prospects.", icon: Video },
  { title: "Customer Retention", desc: "Retention is just as important as acquisition. Our strategies drive continuous value, improving LTV.", icon: Users },
  { title: "Email Marketing", desc: "Strong, positive and engaging designs. Right from crafting a mesmerizing logo to lucrative email newsletters.", icon: Mail },
  { title: "eCommerce Solutions", desc: "Whether WordPress or Open Source, our web services are backed by strong e-Commerce development.", icon: ShoppingCart },
  { title: "Graphics Design", desc: "Create a professional brand experience with handcrafted brochures, reports, and social media materials.", icon: PenTool },
  { title: "Consultation", desc: "Collaborating with businesses to provide handcrafted web design services supporting unique brand objectives.", icon: MessageSquare },
  { title: "Social Media Marketing", desc: "We market your products through various channels. From Facebook fan pages to running Instagram accounts.", icon: Share2 },
  { title: "Branding", desc: "We deliver consistency and brand experiences that turn heads, developed over 7+ years of experience.", icon: Award },
];

/* --- Components --- */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
      <div className="container mx-auto px-6 h-24 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* LOGO IMPLEMENTATION */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="https://araksbrand.com/services/wp-content/uploads/2023/12/Araks-Logo-icon.png" 
              alt="Araks Brand Logo" 
              className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <span className="text-xl font-extrabold tracking-tighter text-slate-900 uppercase brand-font">
              Araks<span className="text-blue-600">Brand</span>
            </span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'About Us', 'Services', 'Projects', 'Testimonial', 'Store', 'Blog', 'Contact Us'].map((item) => (
            <a key={item} href={`#${item.replace(' ', '').toLowerCase()}`} className="text-xs font-bold text-slate-500 hover:text-blue-600 uppercase tracking-widest transition-colors relative group brand-font">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button className="bg-slate-900 text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-blue-600 transition-colors shadow-lg shadow-blue-900/10">
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-900">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-24 bg-white z-40 p-8 flex flex-col gap-6 overflow-y-auto">
          {['Home', 'About Us', 'Services', 'Projects', 'Testimonial', 'Store', 'Blog', 'Contact Us'].map((item) => (
            <a key={item} href="#" className="text-2xl font-bold text-slate-900 hover:text-blue-600 border-b border-slate-100 pb-4">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative w-full min-h-screen pt-24 flex flex-col bg-white overflow-hidden">
      <style>{customStyles}</style>
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="flex-1 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-12 items-center relative z-10">
        
        {/* Left: Dynamic Content */}
        <div className="lg:col-span-8 py-12 lg:py-0">
          <div className="mb-6 flex items-center gap-3 animate-fade-up">
             <div className="w-2 h-2 bg-emerald-500 animate-pulse rounded-full"></div>
             <span className="font-mono text-xs text-blue-600 uppercase tracking-widest">
               Future Ready • {HERO_SLIDES[activeIndex].tag}
             </span>
          </div>

          <div className="relative h-[220px] md:h-[300px]">
            {HERO_SLIDES.map((slide, index) => (
              <div 
                key={index}
                className={`absolute top-0 left-0 w-full transition-all duration-700 ease-in-out transform ${
                  index === activeIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.95] tracking-tight mb-8">
                  {slide.title}
                </h1>
                <p className="text-lg text-slate-500 max-w-lg leading-relaxed border-l-4 border-blue-600 pl-6 font-medium">
                  {slide.subtitle}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 animate-fade-up" style={{animationDelay: '0.2s'}}>
            <button className="px-8 py-4 bg-blue-600 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-2 shadow-xl shadow-blue-500/20">
              Get Quote <ArrowUpRight size={16} />
            </button>
            <button className="px-8 py-4 bg-transparent border border-slate-200 text-slate-900 font-bold text-sm uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-600 transition-all">
              Our Projects
            </button>
          </div>
        </div>

        {/* Right: Technical Visuals */}
        <div className="lg:col-span-4 hidden lg:flex flex-col gap-4 border-l border-slate-200 pl-12 h-full justify-center">
            {HERO_SLIDES.map((slide, idx) => (
                <div 
                    key={idx} 
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer transition-all duration-300 group ${idx === activeIndex ? 'translate-x-4' : 'opacity-40 hover:opacity-100'}`}
                >
                    <span className="font-mono text-xs text-slate-400 mb-1 block">0{idx + 1}</span>
                    <h3 className={`text-xl font-bold ${idx === activeIndex ? 'text-blue-600' : 'text-slate-800'}`}>
                        {slide.tag}
                    </h3>
                    <div className={`h-1 bg-gradient-to-r from-blue-600 to-emerald-400 mt-2 transition-all duration-500 ${idx === activeIndex ? 'w-full' : 'w-0'}`} />
                </div>
            ))}
        </div>
      </div>
    </header>
  );
};

const About = () => (
  <section id="aboutus" className="py-32 bg-slate-50 relative border-t border-slate-200">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        <div className="relative group">
          <div className="absolute -top-6 -left-6 w-full h-full border-2 border-slate-200 z-0 hidden lg:block group-hover:border-blue-600 transition-colors duration-500"></div>
          <img 
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
            alt="Office" 
            className="relative z-10 w-full grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
          <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-8 z-20 max-w-xs hidden md:block shadow-lg">
             <p className="font-bold text-2xl leading-tight">Empowering Brands Since 2018</p>
          </div>
        </div>

        <div className="pt-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-px w-12 bg-emerald-500"></span>
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">Welcome To</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
            Araks Brand<span className="text-blue-600">.</span><br />
            <span className="text-2xl md:text-3xl text-slate-400 font-normal block mt-2">Make IT Yours.</span>
          </h2>

          <div className="space-y-6 text-slate-600 leading-relaxed mb-10 text-lg">
            <p className="font-bold text-xl text-slate-900">
              A Leading Web Development and IT Consulting Brand.
            </p>
            <p>
              Araks brand guides small businesses and large organizations in beginning the journey of business and technology transformation in order to accelerate their path to success. We assist businesses in developing new competencies and embracing tomorrow’s technology needs today.
            </p>
            <p>
              We are a global provider of IT services and Enterprise Solutions to diverse industry domains such as:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 mb-10">
            {['eLearning', 'Real Estate', 'Healthcare', 'Retail', 'Oil & Gas', 'Energy & Utilities', 'Travel', 'Transportation', 'Hospitality'].map(item => (
              <div key={item} className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
                <CheckCircle2 size={14} className="text-blue-600" /> {item}
              </div>
            ))}
          </div>

          <button className="text-blue-600 font-bold uppercase text-xs tracking-widest border-b-2 border-blue-600 pb-1 hover:text-slate-900 hover:border-slate-900 transition-all">
            Learn More
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="bg-white border-t border-slate-200">
    <div className="container mx-auto px-6 py-24">
      <div className="max-w-3xl mb-20">
        <h4 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4">Our Services</h4>
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Empower Your Brand with Our IT Solutions.</h2>
        <p className="text-slate-500 text-xl font-light">
          We cover a wide range of IT services, from designing a logo to marketing your brand and selling products. We are not the only ones who provide digital services, but we do everything well, which sets us apart.
        </p>
      </div>
    </div>

    {/* Architectural Grid Layout */}
    <div className="container mx-auto border-t border-l border-slate-200 grid md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service, index) => (
        <div 
          key={index} 
          className="group border-b border-r border-slate-200 p-10 hover:bg-slate-50 transition-all duration-300 relative overflow-hidden"
        >
          {/* Hover Crosshair Decoration */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Plus size={12} className="text-blue-600" />
          </div>

          <div className="w-12 h-12 bg-slate-100 text-slate-900 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <service.icon size={24} />
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-4 pr-4">{service.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
            {service.desc}
          </p>

          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
            Get Quote <ArrowRight size={14} />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CTA = () => (
  <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-800 skew-x-12 translate-x-1/4 opacity-50"></div>
    <div className="container mx-auto px-6 relative z-10 text-center">
      <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">Let Us Create Your <br/>Unique Designs</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-xl font-light">
        Experts in making your ideas a reality, let us work together to make your design dreams a reality.
      </p>
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        <button className="px-10 py-5 bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-shadow">
          Start Project
        </button>
        <button className="px-10 py-5 bg-transparent border border-slate-700 text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-slate-900 transition-colors">
          Contact Us
        </button>
      </div>
    </div>
  </section>
);

const Clients = () => {
  const clients = [
    { name: "TechFlow", icon: Globe },
    { name: "Nebula", icon: Box },
    { name: "Vertex", icon: Triangle },
    { name: "Quantum", icon: Hexagon },
    { name: "Orbit", icon: Circle },
    { name: "FutureScale", icon: Layers },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h4 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Some of the Clients We Serve</h4>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-24 items-center">
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <div key={i} className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
              <client.icon strokeWidth={1.5} size={40} className="text-blue-600" />
              <span className="text-2xl font-bold tracking-tight text-slate-900">{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => (
  <section className="py-24 bg-slate-50 border-b border-slate-200">
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 p-8 md:p-16 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-600 to-emerald-400"></div>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Join Our Success</h2>
          <p className="text-slate-500 font-medium">Subscribe to Araks brand newsletter and get our latest best and best offers.</p>
        </div>

        <form className="grid md:grid-cols-3 gap-4">
          <input 
            type="text" 
            placeholder="Name" 
            className="w-full bg-slate-50 border border-slate-200 p-4 font-medium focus:outline-none focus:border-blue-600 transition-colors"
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full bg-slate-50 border border-slate-200 p-4 font-medium focus:outline-none focus:border-blue-600 transition-colors"
          />
          <button className="bg-slate-900 text-white font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors">
            Send
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-24 pb-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            {/* LOGO IMPLEMENTATION */}
            <img 
              src="https://araksbrand.com/services/wp-content/uploads/2023/12/Araks-Logo-icon.png" 
              alt="Araks Brand Logo" 
              className="h-10 w-auto object-contain"
            />
            <span className="text-lg font-bold text-slate-900 brand-font">AraksBrand</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
            A Leading Web Development and IT Consulting Brand. Accelerating your path to success since 2018.
          </p>
          <div className="flex gap-4">
            {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-600 hover:text-blue-600 transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-500">
            {['About', 'Services', 'Projects', 'Testimonial', 'Store'].map(link => (
              <li key={link}>
                <a href="#" className="hover:text-blue-600 transition-colors flex items-center gap-2">
                  <ArrowRight size={12} className="opacity-0 -ml-4 hover:opacity-100 hover:ml-0 transition-all" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media Links (as text) */}
        <div>
          <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">Social Media</h4>
          <ul className="space-y-4 text-sm font-medium text-slate-500">
            {['Twitter', 'Facebook', 'Instagram', 'Behance', 'LinkedIn'].map(link => (
              <li key={link}><a href="#" className="hover:text-blue-600 transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-8">Contact Information</h4>
          <ul className="space-y-6 text-sm text-slate-500 font-medium">
            <li className="flex gap-4">
              <MapPin className="text-blue-600 shrink-0" size={20} />
              <span>No 3 Araki Thomas Street Kubwa</span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-blue-600 shrink-0" size={20} />
              <span>+234 814 497 8667</span>
            </li>
            <li className="flex gap-4">
              <Mail className="text-blue-600 shrink-0" size={20} />
              <span>info@araksbrand.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-400">
        <p>Copyright © 2025 Araks Brand</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-600">PRIVACY POLICY</a>
          <a href="#" className="hover:text-blue-600">TERMS OF USE</a>
        </div>
      </div>
    </div>
  </footer>
);

/* --- Main Layout --- */

const App = () => {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CTA />
        <Clients />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;