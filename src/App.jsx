import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ArrowUpRight, Monitor, Smartphone, Layout, 
  Search, Video, Users, Mail, ShoppingCart, PenTool, 
  MessageSquare, Share2, Award, ArrowRight, CheckCircle2,
  Facebook, Twitter, Instagram, Linkedin, Globe,
  Box, Triangle, Hexagon, Circle, Layers, MoveRight, 
  Plus, MapPin, Phone, ChevronLeft, ChevronRight, Terminal
} from 'lucide-react';
import './App.css';

/* --- CSS for Custom Animations & Fonts --- */
const customStyles = `
  /* 1. Import Google Fonts */
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  /* 2. Apply Fonts Globally */
  :root {
    --font-heading: 'Outfit', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
  }

  body {
    font-family: var(--font-body);
  }

  h1, h2, h3, h4, h5, h6, button, .brand-font {
    font-family: var(--font-heading);
  }

  .mono-font {
    font-family: var(--font-mono);
  }

  /* 3. Animations */
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee {
    animation: marquee 40s linear infinite;
  }
  
  .grid-bg {
    background-size: 80px 80px;
    background-image: 
      linear-gradient(to right, rgba(226, 232, 240, 0.5) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(226, 232, 240, 0.5) 1px, transparent 1px);
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  /* Image Reveal Animation */
  @keyframes reveal {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0 0 0 0); }
  }
  .animate-reveal {
    animation: reveal 1s cubic-bezier(0.77, 0, 0.175, 1) forwards;
  }
`;

/* --- Data Constants --- */

const HERO_SLIDES = [
  {
    id: "01",
    title: "DIGITAL \nEVOLUTION",
    subtitle: "We engineer flawless, scalable digital ecosystems.",
    tag: "DEVELOPMENT",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "02",
    title: "COMMERCE \nREDEFINED",
    subtitle: "We cater e-commerce businesses with next-gen solutions.",
    tag: "ECOMMERCE",
    // UPDATED IMAGE HERE
    image: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?auto=format&fit=crop&q=80&w=1000" 
  },
  {
    id: "03",
    title: "BRAND \nVELOCITY",
    subtitle: "Building powerful online authority through data-driven marketing.",
    tag: "MARKETING",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "04",
    title: "VISUAL \nIMPACT",
    subtitle: "Enchanting graphics and user-friendly interfaces.",
    tag: "UI/UX DESIGN",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000"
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
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 transition-all duration-300">
      <div className="container mx-auto px-6 h-24 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src="https://araksbrand.com/services/wp-content/uploads/2023/12/Araks-Logo-icon.png" 
              alt="Araks Brand Logo" 
              className="h-10 w-auto object-contain group-hover:rotate-12 transition-transform duration-500"
            />
            <span className="text-xl font-extrabold tracking-tighter text-slate-900 uppercase brand-font">
              Araks<span className="text-blue-600">Brand</span>
            </span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold text-slate-500 hover:text-blue-600 uppercase tracking-widest transition-colors relative group brand-font">
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button className="bg-slate-900 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg hover:shadow-blue-600/20 clip-path-slant">
            Let's Talk
          </button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-900">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 top-24 bg-white z-40 p-8 flex flex-col gap-6 overflow-y-auto border-t border-slate-100">
          {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
            <a key={item} href="#" className="text-3xl font-black text-slate-900 hover:text-blue-600">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  return (
    <header className="relative w-full min-h-screen pt-24 flex items-center bg-white overflow-hidden">
      <style>{customStyles}</style>
      
      {/* 1. Architectural Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      
      {/* 2. Decorative "Tech" Lines */}
      <div className="absolute top-0 left-12 w-px h-full bg-slate-200 hidden xl:block" />
      <div className="absolute top-0 right-12 w-px h-full bg-slate-200 hidden xl:block" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-slate-200 hidden md:block" />

      <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center py-12">
        
        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Typography & Controls */}
          <div className="lg:col-span-7 relative">
            {/* Status Tag */}
            <div className="flex items-center gap-3 mb-8">
               <div className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-full flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-emerald-500 animate-pulse rounded-full"></div>
                 <span className="mono-font text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                   System Online • v2.0
                 </span>
               </div>
               <span className="mono-font text-[10px] text-blue-600 uppercase tracking-widest font-bold">
                 // {HERO_SLIDES[current].tag}
               </span>
            </div>

            {/* Massive Heading with Staggered Reveal */}
            <div className="relative overflow-hidden mb-8">
                {HERO_SLIDES.map((slide, index) => (
                    <div 
                      key={index}
                      className={`transition-all duration-700 ease-out transform ${
                        index === current ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-full absolute top-0 left-0'
                      }`}
                    >
                      <h1 className="text-6xl md:text-8xl xl:text-9xl font-black text-slate-900 leading-[0.85] tracking-tighter whitespace-pre-line">
                        {slide.title}
                        <span className="text-blue-600">.</span>
                      </h1>
                    </div>
                ))}
            </div>

            {/* Subtitle & CTA */}
            <div className="max-w-md bg-white/80 backdrop-blur-sm p-4 border-l-4 border-blue-600">
               <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6">
                 {HERO_SLIDES[current].subtitle}
               </p>
               <div className="flex items-center gap-6">
                  <button className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-900 hover:text-blue-600 transition-colors">
                    Start Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
                    Read Manifesto
                  </button>
               </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-2 mt-12">
               <button onClick={prevSlide} className="w-12 h-12 border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">
                  <ChevronLeft size={20} />
               </button>
               <button onClick={nextSlide} className="w-12 h-12 border border-slate-200 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                  <ChevronRight size={20} />
               </button>
            </div>
          </div>

          {/* Right: Architectural Image Card */}
          <div className="lg:col-span-5 relative h-[400px] md:h-[500px] lg:h-[600px] w-full">
            {/* The Floating Card */}
            {HERO_SLIDES.map((slide, index) => (
                <div 
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        index === current ? 'opacity-100 translate-x-0 rotate-0' : 'opacity-0 translate-x-20 rotate-6'
                    }`}
                >
                    {/* Image Container with "Tech" Border */}
                    <div className="relative w-full h-full bg-slate-900 p-2 shadow-2xl shadow-blue-900/20">
                        <div className="absolute top-0 left-0 w-full h-full border border-slate-700 opacity-50 pointer-events-none z-20"></div>
                        {/* Corner Markers */}
                        <Plus className="absolute -top-3 -left-3 text-blue-600 z-30" size={24} />
                        <Plus className="absolute -bottom-3 -right-3 text-blue-600 z-30" size={24} />
                        
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover opacity-80 mix-blend-overlay hover:opacity-100 hover:mix-blend-normal transition-all duration-700"
                        />
                        
                        {/* Overlay Info on Image */}
                        <div className="absolute bottom-6 left-6 z-20">
                            <h3 className="text-white text-4xl font-black">{index + 1}</h3>
                            <p className="text-emerald-400 mono-font text-xs uppercase tracking-widest">/ Araks_System_Node</p>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Decorative Behind Blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
      
      {/* Bottom Ticker */}
      <div className="absolute bottom-0 w-full border-t border-slate-200 bg-white py-3 overflow-hidden">
         <div className="flex animate-marquee whitespace-nowrap gap-12 text-xs font-bold uppercase tracking-widest text-slate-400">
             <span>Web Development</span> <Plus size={10} />
             <span>Cloud Architecture</span> <Plus size={10} />
             <span>UI/UX Strategy</span> <Plus size={10} />
             <span>Brand Identity</span> <Plus size={10} />
             <span>React Native</span> <Plus size={10} />
             <span>Next.js Experts</span> <Plus size={10} />
             <span>Web Development</span> <Plus size={10} />
             <span>Cloud Architecture</span> <Plus size={10} />
         </div>
      </div>
    </header>
  );
};

const About = () => (
  <section id="about" className="py-32 bg-slate-50 relative border-t border-slate-200">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        <div className="relative group">
          {/* Tech Border Effect */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-blue-600 z-0 transition-all duration-500 group-hover:w-full group-hover:h-full"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
            alt="Office" 
            className="relative z-10 w-full grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
        </div>

        <div className="pt-8">
          <div className="flex items-center gap-2 mb-6">
            <Terminal size={16} className="text-blue-600" />
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mono-font">About The Agency</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[0.9]">
            WE BUILD DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">REALITIES.</span>
          </h2>

          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p className="font-bold text-slate-900">
              Araks Brand is a global provider of IT services and Enterprise Solutions.
            </p>
            <p>
              We guide small businesses and large organizations through the journey of business and technology transformation. We don't just write code; we assist businesses in developing new competencies and embracing tomorrow’s technology needs today.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 my-10 border-t border-slate-200 pt-8">
            {['eLearning', 'Real Estate', 'Healthcare', 'Retail', 'Oil & Gas', 'Energy', 'Travel', 'Hospitality'].map(item => (
              <div key={item} className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wide hover:text-blue-600 transition-colors cursor-default">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> {item}
              </div>
            ))}
          </div>

          <button className="text-slate-900 font-bold uppercase text-xs tracking-widest border-b-2 border-slate-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
            Read Our Story
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="bg-white border-t border-slate-200">
    <div className="container mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <div className="max-w-2xl">
           <h4 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 mono-font">// Capabilities</h4>
           <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[0.9]">
             FULL STACK <br/> INNOVATION
           </h2>
           <p className="text-slate-500 text-lg">
             We are not the only ones who provide digital services, but we do everything well. That sets us apart.
           </p>
        </div>
        <div className="hidden md:block pb-2">
           <ArrowRight size={48} className="text-slate-200" />
        </div>
      </div>
    </div>

    {/* Architectural Grid Layout */}
    <div className="container mx-auto border-t border-l border-slate-200 grid md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service, index) => (
        <div 
          key={index} 
          className="group border-b border-r border-slate-200 p-12 hover:bg-slate-50 transition-all duration-300 relative overflow-hidden"
        >
          {/* Active indicator */}
          <div className="absolute left-0 top-0 w-1 h-0 bg-blue-600 transition-all duration-300 group-hover:h-full"></div>

          <div className="flex justify-between items-start mb-8">
             <div className="w-14 h-14 bg-slate-100 text-slate-900 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
               <service.icon size={28} strokeWidth={1.5} />
             </div>
             <span className="mono-font text-xs text-slate-300 font-bold">0{index + 1}</span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-4 pr-4">{service.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
            {service.desc}
          </p>

          <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest group-hover:text-blue-600 transition-colors">
            View Details <MoveRight size={14} className="transition-transform group-hover:translate-x-2"/>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CTA = () => (
  <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
    <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/20 blur-3xl rounded-full translate-x-1/3"></div>

    <div className="container mx-auto px-6 relative z-10 text-center">
      <div className="inline-block px-4 py-1 border border-slate-700 rounded-full mb-8">
         <span className="mono-font text-xs text-emerald-400">OPEN FOR NEW PROJECTS</span>
      </div>
      
      <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tight mb-8 leading-[0.9]">
        Let's Create <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Something Iconic</span>
      </h2>
      
      <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-xl font-light">
        Experts in making your ideas a reality. Let's work together to define your digital future.
      </p>
      
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        <button className="px-10 py-5 bg-blue-600 text-white font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-slate-900 transition-all shadow-[0_0_40px_rgba(37,99,235,0.3)]">
          Start Project
        </button>
        <button className="px-10 py-5 bg-transparent border border-slate-700 text-white font-bold uppercase tracking-widest text-sm hover:border-white transition-colors">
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
    <section className="py-24 bg-white border-b border-slate-200 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 flex items-end justify-between border-b border-slate-100 pb-4">
        <h4 className="text-slate-900 font-bold uppercase tracking-widest text-sm">Trusted Partners</h4>
        <span className="mono-font text-xs text-slate-400">SCROLL_X</span>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-32 items-center">
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <div key={i} className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer group">
              <client.icon strokeWidth={1} size={48} className="text-slate-900 group-hover:text-blue-600 transition-colors" />
              <span className="text-3xl font-black tracking-tight text-slate-900">{client.name}</span>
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
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 p-12 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-emerald-400"></div>
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Join Our Success</h2>
          <p className="text-slate-500 font-medium">Subscribe to Araks brand newsletter for market-leading insights.</p>
        </div>

        <form className="grid md:grid-cols-3 gap-0 border border-slate-200">
          <input 
            type="text" 
            placeholder="Name" 
            className="w-full bg-white p-6 font-medium focus:outline-none focus:bg-slate-50 transition-colors border-b md:border-b-0 md:border-r border-slate-200"
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full bg-white p-6 font-medium focus:outline-none focus:bg-slate-50 transition-colors border-b md:border-b-0 md:border-r border-slate-200"
          />
          <button className="bg-slate-900 text-white font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors py-6 md:py-0">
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
            <img 
              src="https://araksbrand.com/services/wp-content/uploads/2023/12/Araks-Logo-icon.png" 
              alt="Araks Brand Logo" 
              className="h-8 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"
            />
            <span className="text-lg font-bold text-slate-900 brand-font">AraksBrand</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
            Accelerating your path to success since 2018.
          </p>
          <div className="flex gap-4">
            {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all">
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

      <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs mono-font text-slate-400">
        <p>© 2025 ARAKS BRAND SYSTEM.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-600">PRIVACY PROTOCOL</a>
          <a href="#" className="hover:text-blue-600">TERMS OF ENGAGEMENT</a>
        </div>
      </div>
    </div>
  </footer>
);

/* --- Main Layout --- */

const App = () => {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-600 selection:text-white">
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