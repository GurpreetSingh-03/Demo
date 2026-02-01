'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: '🏆',
      title: 'Premium Quality',
      desc: 'Stringent quality control measures ensure only the finest products reach our clients'
    },
    {
      icon: '🌱',
      title: 'Sustainable Sourcing',
      desc: 'Environmentally responsible practices from farm to facility'
    },
    {
      icon: '🚚',
      title: 'Timely Delivery',
      desc: 'Efficient logistics network ensuring products arrive fresh and on time'
    },
    {
      icon: '💼',
      title: 'Expert Support',
      desc: 'Dedicated team providing technical expertise and customer service'
    },
    {
      icon: '🔒',
      title: 'Safety First',
      desc: 'Comprehensive safety protocols and certifications for peace of mind'
    },
    {
      icon: '💡',
      title: 'Innovation Driven',
      desc: 'Continuous R&D to develop cutting-edge food and aroma solutions'
    }
  ];

  const products = [
    {
      number: '01',
      title: 'Food Ingredients',
      desc: 'Premium natural and synthetic ingredients for food manufacturing, including flavors, colors, and functional additives.'
    },
    {
      number: '02',
      title: 'Aroma Chemicals',
      desc: 'High-purity aromatic compounds for perfumery, cosmetics, and household products.'
    },
    {
      number: '03',
      title: 'Essential Oils',
      desc: 'Pure, therapeutic-grade essential oils extracted through sustainable processes.'
    },
    {
      number: '04',
      title: 'Custom Solutions',
      desc: 'Tailored formulations and technical support for your specific requirements.'
    }
  ];

  return (
    <div className="relative">
      {/* Background effect */}
      <div className="fixed inset-0 pointer-events-none z-0"
           style={{
             background: 'radial-gradient(circle at 20% 50%, rgba(26, 77, 46, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(144, 169, 85, 0.03) 0%, transparent 50%)'
           }}></div>
      
      <div className="relative z-10">
        {/* Navbar */}
        <nav className={`fixed top-0 left-0 right-0 z-1000 py-6 px-[5%] flex justify-between items-center transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] animate-slideDown ${
          scrolled ? 'bg-[rgba(254,249,243,0.95)] backdrop-blur-[20px] shadow-[0_4px_30px_rgba(26,77,46,0.08)] py-4' : ''
        }`}>
          <div className="font-playfair text-3xl font-semibold text-primary tracking-[-0.5px]">
            Giat <span className="text-gold italic">Nourish</span>
          </div>
          <ul className="flex gap-12 list-none items-center">
            <li><Link href="/" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-width after:duration-300 hover:after:w-full">Home</Link></li>
            <li><Link href="/products" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-width after:duration-300 hover:after:w-full">Products</Link></li>
            <li><a href="#about" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-width after:duration-300 hover:after:w-full">About</a></li>
            <li><a href="#contact" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-width after:duration-300 hover:after:w-full">Contact</a></li>
            <li><button className="py-2.5 px-8 bg-primary text-white border-none rounded-full font-outfit font-medium cursor-pointer transition-all duration-300 hover:bg-secondary hover:translate-y-[-2px] hover:shadow-[0_8px_20px_rgba(26,77,46,0.2)] text-[0.95rem]">Login</button></li>
          </ul>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center pt-32 pb-16 px-[5%] relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto grid grid-cols-2 gap-16 items-center w-full">
            <div className="hero-text">
              <h1 className="font-playfair text-7xl font-semibold text-primary leading-[1.1] mb-6 tracking-[-2px] animate-fadeInUp">
                Nourishing Lives with <span className="text-gold italic">Nature&apos;s</span> Finest
              </h1>
              <p className="text-xl text-[#666] leading-relaxed mb-10 font-light animate-fadeInUp animation-delay-200">
                Leading manufacturer and supplier of premium food ingredients and aroma chemicals, crafting excellence through innovation and quality.
              </p>
              <div className="cta-buttons flex gap-6 animate-fadeInUp animation-delay-400">
                <Link href="/products" className="py-4 px-10 bg-primary text-white border-none rounded-full font-outfit font-medium text-base cursor-pointer transition-all duration-300 hover:bg-secondary hover:translate-y-[-3px] hover:shadow-[0_10px_30px_rgba(26,77,46,0.3)] no-underline">
                  Explore Products
                </Link>
                <button className="py-4 px-10 bg-transparent text-primary border-2 border-primary rounded-full font-outfit font-medium text-base cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white hover:translate-y-[-3px]">
                  Contact Us
                </button>
              </div>
            </div>

            <div className="hero-visual relative h-[600px] animate-fadeInRight animation-delay-300">
              <div className="absolute top-[10%] left-[10%] w-72 bg-white rounded-2xl p-8 shadow-[0_20px_60px_rgba(26,77,46,0.15)] animate-float">
                <div className="w-12 h-12 bg-gradient-135 from-primary to-secondary rounded-xl flex items-center justify-center text-2xl mb-4">🌿</div>
                <div className="font-playfair text-xl text-primary mb-2">Natural Ingredients</div>
                <div className="text-sm text-[#666] leading-relaxed">Sourced from the finest organic farms globally</div>
              </div>
              <div className="absolute top-[40%] right-[5%] w-64 bg-white rounded-2xl p-8 shadow-[0_20px_60px_rgba(26,77,46,0.15)] animate-float animation-delay-1000">
                <div className="w-12 h-12 bg-gradient-135 from-primary to-secondary rounded-xl flex items-center justify-center text-2xl mb-4">🔬</div>
                <div className="font-playfair text-xl text-primary mb-2">Lab Certified</div>
                <div className="text-sm text-[#666] leading-relaxed">ISO certified quality assurance processes</div>
              </div>
              <div className="absolute bottom-[15%] left-[20%] w-60 bg-white rounded-2xl p-8 shadow-[0_20px_60px_rgba(26,77,46,0.15)] animate-float animation-delay-2000">
                <div className="w-12 h-12 bg-gradient-135 from-primary to-secondary rounded-xl flex items-center justify-center text-2xl mb-4">🌍</div>
                <div className="font-playfair text-xl text-primary mb-2">Global Reach</div>
                <div className="text-sm text-[#666] leading-relaxed">Serving clients across 40+ countries</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 px-[5%] bg-white relative">
          <div className="text-center mb-20">
            <h2 className="font-playfair text-5xl text-primary mb-4 tracking-[-1px]">Why Choose Giat Nourish</h2>
            <p className="text-lg text-[#666] max-w-2xl mx-auto mb-20">
              Committed to delivering exceptional quality and innovation in every product
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="p-12 rounded-2xl bg-cream transition-all duration-400 cursor-pointer border-2 border-transparent hover:translate-y-[-10px] hover:border-accent hover:shadow-[0_20px_50px_rgba(26,77,46,0.1)] animate-fadeInUp"
                   style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <div className="w-16 h-16 bg-gradient-135 from-primary to-secondary rounded-full flex items-center justify-center text-3xl mb-6 text-white">
                  {feature.icon}
                </div>
                <h3 className="font-playfair text-2xl text-primary mb-4">{feature.title}</h3>
                <p className="text-[#666] leading-relaxed text-[0.95rem]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="py-32 px-[5%] bg-gradient-135 from-primary to-secondary text-white">
          <div className="text-center mb-20">
            <h2 className="font-playfair text-5xl text-white mb-4 tracking-[-1px]">Our Product Range</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-20">
              Comprehensive solutions for the food and fragrance industries
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-2 gap-12">
            {products.map((product, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-[10px] rounded-2xl p-12 border border-white/20 transition-all duration-400 hover:translate-y-[-5px] hover:bg-white/15 animate-fadeInUp"
                   style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <div className="font-playfair text-6xl opacity-30 italic">{product.number}</div>
                <h3 className="font-playfair text-4xl mb-4 mt-2">{product.title}</h3>
                <p className="leading-relaxed opacity-90">{product.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-[5%] bg-light text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-playfair text-5xl text-primary mb-6 tracking-[-1px]">Ready to Partner with Excellence?</h2>
            <p className="text-xl text-[#666] mb-12 leading-relaxed">
              Join hundreds of satisfied clients who trust Giat Nourish for their food and aroma chemical needs. Let&apos;s create something extraordinary together.
            </p>
            <button className="py-5 px-14 bg-primary text-white border-none rounded-full font-outfit font-medium text-lg cursor-pointer transition-all duration-300 hover:bg-secondary hover:translate-y-[-3px] hover:shadow-[0_10px_30px_rgba(26,77,46,0.3)]">
              Get Started Today
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-primary text-white py-16 px-[5%]">
          <div className="max-w-6xl mx-auto grid grid-cols-4 gap-16 mb-12">
            <div>
              <div className="font-playfair text-2xl mb-4">Giat Nourish</div>
              <p className="opacity-80 leading-relaxed text-[0.95rem]">
                Leading manufacturer and supplier of premium food ingredients and aroma chemicals, committed to quality and innovation since establishment.
              </p>
            </div>
            <div>
              <h4 className="font-playfair text-lg mb-6">Products</h4>
              <ul className="list-none">
                <li className="mb-2"><a href="#food" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Food Ingredients</a></li>
                <li className="mb-2"><a href="#aroma" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Aroma Chemicals</a></li>
                <li className="mb-2"><a href="#oils" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Essential Oils</a></li>
                <li className="mb-2"><a href="#custom" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Custom Solutions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-playfair text-lg mb-6">Company</h4>
              <ul className="list-none">
                <li className="mb-2"><a href="#about" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">About Us</a></li>
                <li className="mb-2"><a href="#quality" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Quality Assurance</a></li>
                <li className="mb-2"><a href="#certifications" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Certifications</a></li>
                <li className="mb-2"><a href="#careers" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-playfair text-lg mb-6">Contact</h4>
              <ul className="list-none">
                <li className="mb-2"><a href="mailto:info@giatnourish.com" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">info@giatnourish.com</a></li>
                <li className="mb-2"><a href="tel:+911234567890" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">+91 123 456 7890</a></li>
                <li className="mb-2"><a href="#support" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Customer Support</a></li>
                <li className="mb-2"><a href="#locations" className="text-white opacity-80 no-underline hover:opacity-100 transition-opacity duration-300">Our Locations</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center opacity-60 text-sm">
            © 2024 Giat Nourish India Limited. All rights reserved.
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .z-1000 { z-index: 1000; }
        .bg-gradient-135 { background: linear-gradient(135deg, var(--primary), var(--secondary)); }
      `}</style>
    </div>
  );
}