'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(isLogin ? 'Login functionality would be implemented here' : 'Signup functionality would be implemented here');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Left Panel */}
      <div className="bg-gradient-135 from-primary to-secondary flex items-center justify-center p-16 relative overflow-hidden">
        <div className="relative z-10 text-white max-w-lg">
          <div className="font-playfair text-5xl font-semibold mb-8 tracking-[-1px]">
            Giat <span className="text-light italic">Nourish</span>
          </div>
          <p className="text-xl mb-8 opacity-90 leading-relaxed font-light">
            Access your account to manage orders, track shipments, and explore our premium range of food ingredients and aroma chemicals.
          </p>

          <div className="flex flex-col gap-6 mt-12">
            <div className="p-6 bg-white/10 backdrop-blur-[10px] rounded-xl border border-white/20 transition-all duration-300 hover:translate-x-4 hover:bg-white/15">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">🔐</div>
                <div className="flex-1">
                  <div className="font-medium text-lg mb-1">Secure Access</div>
                  <div className="opacity-80 text-sm">Bank-level encryption for your data</div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur-[10px] rounded-xl border border-white/20 transition-all duration-300 hover:translate-x-4 hover:bg-white/15">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">📊</div>
                <div className="flex-1">
                  <div className="font-medium text-lg mb-1">Real-time Updates</div>
                  <div className="opacity-80 text-sm">Track your orders and inventory</div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur-[10px] rounded-xl border border-white/20 transition-all duration-300 hover:translate-x-4 hover:bg-white/15">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">🤝</div>
                <div className="flex-1">
                  <div className="font-medium text-lg mb-1">Dedicated Support</div>
                  <div className="opacity-80 text-sm">24/7 customer assistance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="bg-cream flex items-center justify-center p-16 relative">
        <div className="w-full max-w-lg relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-primary font-medium no-underline mb-12 hover:text-secondary transition-all duration-300">
            <span>←</span> Back to Home
          </Link>

          <div className="mb-12">
            <h1 className="font-playfair text-5xl text-primary mb-2 tracking-[-1px]" id="formTitle">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-gray-600 text-lg" id="formSubtitle">
              {isLogin ? 'Sign in to continue to your account' : 'Join us to get started'}
            </p>
            <div className="mt-2">
              <span id="toggleText">{isLogin ? "Don't have an account? " : 'Already have an account? '}</span>
              <button 
                className="bg-none border-none text-secondary font-medium cursor-pointer underline font-outfit text-lg"
                onClick={toggleForm}
                id="toggleBtn"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </div>

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="font-medium text-dark text-[0.95rem]">Full Name</label>
                <input 
                  type="text" 
                  className="p-4 border-2 border-[#e0e0e0] rounded-xl font-outfit text-base transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]"
                  placeholder="Enter your full name"
                  id="nameInput"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="font-medium text-dark text-[0.95rem]">Email Address</label>
              <input 
                type="email" 
                className="p-4 border-2 border-[#e0e0e0] rounded-xl font-outfit text-base transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-medium text-dark text-[0.95rem]">Password</label>
              <input 
                type="password" 
                className="p-4 border-2 border-[#e0e0e0] rounded-xl font-outfit text-base transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]"
                placeholder="Enter your password"
                required
              />
            </div>

            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="font-medium text-dark text-[0.95rem]">Confirm Password</label>
                <input 
                  type="password" 
                  className="p-4 border-2 border-[#e0e0e0] rounded-xl font-outfit text-base transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]"
                  placeholder="Confirm your password"
                  id="confirmInput"
                  required={!isLogin}
                />
              </div>
            )}

            {isLogin && (
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-5 h-5 cursor-pointer accent-primary" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" className="text-secondary font-medium no-underline hover:text-primary transition-colors duration-300">
                  Forgot Password?
                </a>
              </div>
            )}

            <button type="submit" className="p-5 bg-primary text-white border-none rounded-xl font-outfit font-semibold text-lg cursor-pointer mt-4 hover:bg-secondary hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(26,77,46,0.3)] transition-all duration-300">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>

            <div className="flex items-center gap-4 my-8 text-gray-500 text-sm">
              <div className="flex-1 h-px bg-[#e0e0e0]"></div>
              <span>or continue with</span>
              <div className="flex-1 h-px bg-[#e0e0e0]"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button type="button" className="p-4 border-2 border-[#e0e0e0] bg-white rounded-xl font-outfit font-medium cursor-pointer flex items-center justify-center gap-2 hover:border-primary hover:bg-cream hover:scale-105 transition-all duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              <button type="button" className="p-4 border-2 border-[#e0e0e0] bg-white rounded-xl font-outfit font-medium cursor-pointer flex items-center justify-center gap-2 hover:border-primary hover:bg-cream hover:scale-105 transition-all duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        .bg-gradient-135 {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
        }
      `}</style>
    </div>
  );
}