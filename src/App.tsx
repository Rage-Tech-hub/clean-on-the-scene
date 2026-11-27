import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type FormEvent,
} from 'react';

type PackageCard = {
  name: string;
  price: string;
  time: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
};

type AddOn = {
  name: string;
  price: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

const logoUrl = '/clean-on-the-scene-logo.png';
const phoneDisplay = '404-304-5119';
const phoneHref = 'tel:+14043045119';
const smsBase = 'sms:+14043045119';
const email = 'booking@cleanonscene.com';

const primaryPackages: PackageCard[] = [
  {
    name: 'Exterior Only',
    price: '$85 / $100',
    time: '1–1.5 hours',
    summary: 'A maintenance-focused exterior clean for small and large vehicles.',
    highlights: ['Exterior maintenance service'],
  },
  {
    name: 'Interior Only',
    price: '$85 / $100',
    time: '1–1.5 hours',
    summary: 'A maintenance-focused interior clean for small and large vehicles.',
    highlights: ['Interior maintenance service'],
  },
  {
    name: 'Quick Detail',
    price: '$125 / $150',
    time: '1.5–2 hours',
    summary: 'Solid full-detail reset when you want interior and exterior cleaned without wax.',
    highlights: ['Full interior and exterior detail', 'Snow foam exterior wash', 'Wheel/tire deep clean + dressing', 'No wax'],
  },
  {
    name: 'Maintenance Detail',
    price: '$150 / $175',
    time: '2–3 hours',
    summary: 'A fuller upkeep package with added interior coating and carnauba wax.',
    highlights: ['Full interior and exterior detail', 'Snow foam exterior wash', 'Wheel/tire deep clean', 'Interior coating', 'Carnauba wax'],
    featured: true,
  },
  {
    name: 'Premium Detail',
    price: '$175 / $200',
    time: '3+ hours',
    summary: 'A deeper detail for drivers who want steam cleaning and added protection.',
    highlights: ['Full interior and exterior detail', 'Snow foam exterior wash', 'Wheel/tire deep clean', 'Interior steam clean', 'Hydroshield ceramic wax'],
  },
  {
    name: 'Paint Correction + Ceramic Coating',
    price: '$500+',
    time: '6–10+ hours',
    summary: 'One-step, two-step, or three-step correction options that include exterior detail and clay bar prep.',
    highlights: ['Exterior detail included', 'Clay bar prep', 'Up to 3-step buff/polish', 'Ceramic coating'],
  },
];

const addOns: AddOn[] = [
  { name: 'Air Freshener', price: '+$5' },
  { name: 'Pet Hair Removal', price: '+$25' },
  { name: 'Headlight Restoration', price: '+$50' },
  { name: 'Clay Bar', price: '+$50' },
  { name: 'Odor Removal', price: '+$50' },
  { name: 'Engine Bay Detail', price: '+$50' },
  { name: 'De-Badge / Polish', price: '+$75' },
  { name: 'Interior Extraction', price: '+$75' },
];

const faqs: FaqItem[] = [
  {
    question: 'Do you come to my home or office?',
    answer:
      'Yes. Clean on the Scene says your car can be cared for at home, work, or wherever it is parked in the Metro Atlanta area.',
  },
  {
    question: 'How much does mobile detailing cost?',
    answer:
      'Published starting prices begin at $85 / $100 for exterior-only and interior-only service, $125 / $150 for a quick detail, $150 / $175 for a maintenance detail, and $175 / $200 for a premium detail.',
  },
  {
    question: 'How long does each service take?',
    answer:
      'Exterior-only and interior-only packages are listed at 1–1.5 hours, quick detail at 1.5–2 hours, maintenance detail at 2–3 hours, premium detail at 3+ hours, and paint correction/coating at 6–10+ hours.',
  },
  {
    question: 'Do prices ever change from the posted rate?',
    answer:
      'Yes. The business notes that prices may vary based on the condition of the vehicle.',
  },
  {
    question: 'What if I am outside Metro Atlanta?',
    answer:
      'The posted policy says service outside Metro Atlanta (I-285) adds $2 per mile.',
  },
  {
    question: 'Do you accept cards?',
    answer:
      'Yes, but the business notes a 3% processing fee for credit and debit cards and says cash is preferred.',
  },
];

// Icons
const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const StarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const themeStyles = {
  '--ink': '#062F2F',
  '--teal': '#004038',
  '--mist': '#508090',
  '--sky': '#58B8C8',
  '--cream': '#F8D8A0',
  '--orange': '#C86800',
  '--sand': '#FCFAF5',
  '--paper': '#FFFFFF',
} as CSSProperties;

function App() {
  const [formData, setFormData] = useState({
    name: '',
    vehicle: '',
    area: '',
    service: '',
  });
  const [formNotice, setFormNotice] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.title = 'Premium Mobile Detailing in Atlanta | Clean on the Scene';
  }, []);

  const quoteSmsLink = useMemo(() => {
    const body = encodeURIComponent(
      'Hi Clean on the Scene, I would like a quote for my vehicle in Metro Atlanta.',
    );
    return `${smsBase}?body=${body}`;
  }, []);

  const track = (eventName: string, detail?: Record<string, string>) => {
    const dataLayerWindow = window as Window & {
      dataLayer?: Array<Record<string, unknown>>;
    };
    dataLayerWindow.dataLayer?.push({
      event: eventName,
      ...detail,
    });
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent('Quote Request - Clean on the Scene');
    const body = encodeURIComponent(
      [
        `Name: ${formData.name || 'Not provided'}`,
        `Vehicle: ${formData.vehicle || 'Not provided'}`,
        `Area: ${formData.area || 'Not provided'}`,
        `Service needed: ${formData.service || 'Not provided'}`,
      ].join('\n'),
    );

    track('quote_form_submit', {
      service: formData.service || 'not_provided',
      area: formData.area || 'not_provided',
    });

    setFormNotice('Your email app should open with your quote request. If it does not, call or text 404-304-5119.');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[var(--sand)] text-[var(--ink)] overflow-x-hidden selection:bg-[var(--teal)] selection:text-[var(--cream)]" style={themeStyles}>
      <style>{`
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
        
        /* Premium Reveal Animations */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .reveal.is-revealed {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        
        /* Floating Bubbles Animation */
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 7s ease-in-out 2s infinite; }
        .animate-float-slow { animation: float 8s ease-in-out 1s infinite; }

        /* Marquee Animation */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: flex;
          width: max-content;
        }

        /* Glassmorphism Utilities */
        .glass-panel {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glass-panel-light {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }

        /* Input Floating Label */
        .floating-input:focus ~ .floating-label,
        .floating-input:not(:placeholder-shown) ~ .floating-label {
          top: -12px;
          font-size: 0.75rem;
          color: var(--teal);
          background: white;
          padding: 0 4px;
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: var(--sand); }
        ::-webkit-scrollbar-thumb { background: var(--mist); border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--teal); }
      `}</style>

      {/* Sticky Mobile CTA */}
      <div className="fixed inset-x-0 bottom-6 z-50 px-4 md:hidden pointer-events-none">
        <div className="mx-auto flex max-w-sm gap-3 p-2 glass-panel-light rounded-full shadow-2xl pointer-events-auto">
          <a
            href={phoneHref}
            onClick={() => track('call_click', { placement: 'sticky_mobile' })}
            className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-4 py-3.5 text-sm font-bold text-white shadow-lg transition-transform active:scale-95"
          >
            <PhoneIcon /> Call Now
          </a>
          <a
            href="#quote"
            onClick={() => track('quote_click', { placement: 'sticky_mobile' })}
            className="flex-1 rounded-full border-2 border-[var(--teal)] bg-white px-4 py-3.5 text-center text-sm font-bold text-[var(--teal)] transition-transform active:scale-95"
          >
            Get Quote
          </a>
        </div>
      </div>

      {/* Navigation */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-panel-light shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-[var(--cream)] shadow-lg transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
              <img src={logoUrl} alt="Clean on the Scene" className="h-full w-full object-cover" />
            </div>
            <div className={`transition-colors duration-300 ${isScrolled ? 'text-[var(--teal)]' : 'text-white'}`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--orange)]">Clean on the Scene</p>
              <p className="text-sm font-medium opacity-90">Atlanta Mobile Detailing</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {['Services', 'FAQ', 'Quote'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium tracking-wide transition-all hover:opacity-100 ${isScrolled ? 'text-[var(--ink)] opacity-70 hover:text-[var(--teal)]' : 'text-white opacity-80 hover:text-[var(--cream)]'}`}
              >
                {item}
              </a>
            ))}
            <a
              href={phoneHref}
              onClick={() => track('call_click', { placement: 'header' })}
              className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all hover:scale-105 hover:shadow-lg ${isScrolled ? 'bg-[var(--teal)] text-white' : 'bg-[var(--cream)] text-[var(--teal)]'}`}
            >
              <PhoneIcon /> {phoneDisplay}
            </a>
          </nav>
        </div>
      </header>

      {/* Premium Hero Section */}
      <section id="top" className="relative flex min-h-[95vh] items-center justify-center overflow-hidden bg-[var(--teal)] pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--ink)] via-[var(--teal)] to-[#002a24] opacity-90 z-0"></div>
        
        {/* Floating Bubbles */}
        <div className="absolute top-[15%] left-[10%] w-32 h-32 rounded-full border border-[var(--cream)]/20 bg-[var(--cream)]/5 animate-float z-0 backdrop-blur-sm"></div>
        <div className="absolute top-[40%] right-[15%] w-48 h-48 rounded-full border border-[var(--sky)]/20 bg-[var(--sky)]/10 animate-float-delayed z-0 backdrop-blur-md"></div>
        <div className="absolute bottom-[20%] left-[20%] w-24 h-24 rounded-full border border-[var(--orange)]/20 bg-[var(--orange)]/10 animate-float-slow z-0 backdrop-blur-sm"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <div className="max-w-2xl reveal">
              <div className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-sm font-medium text-[var(--cream)] mb-8 shadow-2xl">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--cream)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--cream)]"></span>
                </span>
                Mobile detailing that comes to you
              </div>

              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.1]">
                The standard in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cream)] to-[var(--sky)]">
                  Atlanta detailing.
                </span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-white/80 max-w-xl font-light">
                We bring the showroom to your driveway. Professional exterior, interior, and paint correction packages with published starting prices. No waiting rooms, no drop-offs.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={phoneHref}
                  className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[var(--cream)] px-8 py-4 text-base font-bold text-[var(--teal)] shadow-2xl transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(248,216,160,0.4)]"
                >
                  <PhoneIcon /> Call {phoneDisplay}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full glass-panel px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/10 hover:scale-105"
                >
                  View Packages
                </a>
              </div>
            </div>

            {/* Hero Quick Info Card */}
            <div className="reveal delay-200 lg:justify-self-end w-full max-w-md">
              <div className="glass-panel rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v8H3c-.6 0-1 .4-1 1v3h2c0 1.7 1.3 3 3 3s3-1.3 3-3h6c0 1.7 1.3 3 3 3s3-1.3 3-3z"/></svg>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <StarIcon /> Why Clean on the Scene?
                </h3>
                
                <ul className="space-y-6">
                  {[
                    { title: "Published Starting Prices", desc: "Small / Large rates clearly listed starting at $85/$100." },
                    { title: "We Come To You", desc: "Service at your home or work in Metro Atlanta." },
                    { title: "Full Range of Service", desc: "From maintenance washes to 3-step paint correction." }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-[var(--cream)]/20 flex items-center justify-center text-[var(--cream)]">
                        <CheckIcon />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-sm text-white/70 mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Marquee */}
      <div className="bg-[var(--ink)] py-4 overflow-hidden border-y border-white/10">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-sm font-bold tracking-[0.2em] text-[var(--cream)]/80 uppercase">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span>Metro Atlanta's Premier Mobile Detailing</span>
              <span className="w-2 h-2 rounded-full bg-[var(--orange)]"></span>
              <span>We Come To Your Driveway</span>
              <span className="w-2 h-2 rounded-full bg-[var(--orange)]"></span>
              <span>Published Starting Pricing</span>
              <span className="w-2 h-2 rounded-full bg-[var(--orange)]"></span>
              <span>No Waiting Rooms</span>
              <span className="w-2 h-2 rounded-full bg-[var(--orange)]"></span>
            </div>
          ))}
        </div>
      </div>

      <main>
        {/* Services Section */}
        <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal">
              <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--orange)] mb-3">Our Packages</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-[var(--teal)] mb-6">Real pricing. Real results.</h3>
              <p className="text-lg text-gray-600">
                Transparent small / large starting rates so you know what to expect. Condition of the vehicle may adjust final pricing.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {primaryPackages.map((item, index) => (
                <div 
                  key={item.name} 
                  className={`reveal delay-${(index % 3 + 1) * 100} group relative rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                    item.featured 
                      ? 'bg-[var(--teal)] text-white shadow-xl shadow-[var(--teal)]/20' 
                      : 'bg-white border border-gray-100 shadow-lg text-[var(--ink)] hover:border-[var(--sky)]'
                  }`}
                >
                  {item.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--orange)] text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${item.featured ? 'text-[var(--cream)]' : 'text-[var(--mist)]'}`}>
                        {item.time}
                      </p>
                      <h4 className="text-2xl font-bold">{item.name}</h4>
                    </div>
                  </div>

                  <div className={`my-6 pb-6 border-b ${item.featured ? 'border-white/20' : 'border-gray-100'}`}>
                    <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${item.featured ? 'text-white/70' : 'text-gray-500'}`}>Starting At</p>
                    <p className="text-3xl font-bold tracking-tight">{item.price}</p>
                  </div>

                  <p className={`text-sm mb-6 ${item.featured ? 'text-white/80' : 'text-gray-600'}`}>
                    {item.summary}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-3 text-sm font-medium">
                        <span className={`mt-0.5 flex-shrink-0 ${item.featured ? 'text-[var(--cream)]' : 'text-[var(--teal)]'}`}>
                          <CheckIcon />
                        </span>
                        {hl}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#quote"
                    className={`block w-full text-center py-3.5 rounded-xl font-bold transition-all ${
                      item.featured
                        ? 'bg-[var(--cream)] text-[var(--teal)] hover:bg-white'
                        : 'bg-[var(--sand)] text-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-white'
                    }`}
                  >
                    Select Package
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons & CTA Banner */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl reveal">
            <div className="rounded-[2.5rem] bg-[var(--ink)] overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--teal)] rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
              
              <div className="relative p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-4">Enhance your detail.</h3>
                  <p className="text-[var(--cream)] text-lg mb-8">Popular add-ons for a complete reset.</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {addOns.map((addon) => (
                      <div key={addon.name} className="glass-panel rounded-xl p-4 flex justify-between items-center group hover:bg-white/10 transition-colors">
                        <span className="text-sm font-medium text-white/90">{addon.name}</span>
                        <span className="text-sm font-bold text-[var(--sky)]">{addon.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel-light !bg-white rounded-[2rem] p-8 md:p-10 text-center">
                  <h4 className="text-2xl font-bold text-[var(--teal)] mb-4">Ready to book?</h4>
                  <p className="text-gray-600 mb-8">
                    Call or text us directly for the fastest response, or use our quick quote form below.
                  </p>
                  <a
                    href={phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 mb-4"
                  >
                    <PhoneIcon /> Call {phoneDisplay}
                  </a>
                  <a
                    href={quoteSmsLink}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--teal)] bg-transparent px-8 py-4 text-lg font-bold text-[var(--teal)] transition-colors hover:bg-[var(--teal)] hover:text-white"
                  >
                    Text for a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-3xl reveal">
            <div className="text-center mb-16">
              <h2 className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--orange)] mb-3">FAQ</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[var(--teal)]">Common Questions</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((item, index) => (
                <details 
                  key={index} 
                  className="group border border-gray-200 bg-white rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden transition-all duration-300 hover:border-[var(--teal)] hover:shadow-md"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-[var(--ink)] font-bold text-lg">
                    {item.question}
                    <span className="relative ml-1.5 h-5 w-5 flex-shrink-0 transition duration-300 group-open:-rotate-180">
                      <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 h-5 w-5 opacity-100 group-open:opacity-0 text-[var(--teal)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 h-5 w-5 opacity-0 group-open:opacity-100 text-[var(--orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Form Section */}
        <section id="quote" className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl reveal">
            <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
              <div className="p-8 md:p-12">
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-bold text-[var(--teal)] mb-4">Request a Custom Quote</h3>
                  <p className="text-gray-600">Fill out this short form, and it will prepare an email directly to us.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative">
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="floating-input peer w-full border-b-2 border-gray-200 bg-transparent px-0 py-3 text-gray-900 placeholder-transparent focus:border-[var(--teal)] focus:outline-none focus:ring-0"
                        placeholder="Name"
                      />
                      <label htmlFor="name" className="floating-label absolute left-0 -top-3.5 text-sm font-medium text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[var(--teal)] bg-white px-1">
                        Your Name
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        id="vehicle"
                        type="text"
                        name="vehicle"
                        value={formData.vehicle}
                        onChange={handleChange}
                        required
                        className="floating-input peer w-full border-b-2 border-gray-200 bg-transparent px-0 py-3 text-gray-900 placeholder-transparent focus:border-[var(--teal)] focus:outline-none focus:ring-0"
                        placeholder="Vehicle"
                      />
                      <label htmlFor="vehicle" className="floating-label absolute left-0 -top-3.5 text-sm font-medium text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[var(--teal)] bg-white px-1">
                        Vehicle Make/Model
                      </label>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative">
                      <input
                        id="area"
                        type="text"
                        name="area"
                        value={formData.area}
                        onChange={handleChange}
                        required
                        className="floating-input peer w-full border-b-2 border-gray-200 bg-transparent px-0 py-3 text-gray-900 placeholder-transparent focus:border-[var(--teal)] focus:outline-none focus:ring-0"
                        placeholder="Area"
                      />
                      <label htmlFor="area" className="floating-label absolute left-0 -top-3.5 text-sm font-medium text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-[var(--teal)] bg-white px-1">
                        Your Area / City
                      </label>
                    </div>

                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="peer w-full border-b-2 border-gray-200 bg-transparent px-0 py-3 text-gray-900 focus:border-[var(--teal)] focus:outline-none focus:ring-0 appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select a Package</option>
                        {primaryPackages.map((item) => (
                          <option key={item.name} value={item.name}>{item.name}</option>
                        ))}
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="group relative flex w-full justify-center rounded-full bg-[var(--teal)] px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl focus:outline-none"
                    >
                      <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></span>
                      Prepare Email Quote
                    </button>
                    {formNotice && <p className="mt-4 text-center text-sm font-medium text-green-600">{formNotice}</p>}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--ink)] py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full overflow-hidden bg-white/10 p-0.5">
              <img src={logoUrl} alt="Clean on the Scene" className="h-full w-full object-cover rounded-full" />
            </div>
            <div>
              <p className="font-bold text-white text-lg">Clean on the Scene</p>
              <p className="text-[var(--cream)] text-sm">Atlanta Mobile Detailing</p>
            </div>
          </div>
          
          <div className="text-center md:text-right text-sm text-gray-400">
            <p className="mb-2">Call or Text: <a href={phoneHref} className="text-white hover:text-[var(--sky)] transition-colors">{phoneDisplay}</a></p>
            <p>Email: <a href={`mailto:${email}`} className="text-white hover:text-[var(--sky)] transition-colors">{email}</a></p>
            <p className="mt-4 text-xs opacity-60">Prices subject to change based on vehicle condition. 3% card processing fee applies.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
