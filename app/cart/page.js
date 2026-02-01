'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  const updateQuantity = (productId, change) => {
    setCart(prevCart => {
      const newCart = prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + change;
          if (newQuantity <= 0) {
            return null;
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean);
      
      localStorage.setItem('cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const removeItem = (productId) => {
    setCart(prevCart => {
      const newCart = prevCart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const clearCart = () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      setCart([]);
      setDiscount(0);
      localStorage.setItem('cart', JSON.stringify([]));
    }
  };

  const applyPromo = () => {
    const promoCode = document.getElementById('promoInput')?.value.toUpperCase() || '';
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (promoCode === 'WELCOME10') {
      setDiscount(Math.round(subtotal * 0.1));
      alert('Promo code applied! 10% discount');
    } else if (promoCode === 'SAVE500') {
      setDiscount(500);
      alert('Promo code applied! ₹500 discount');
    } else if (promoCode) {
      alert('Invalid promo code');
    }
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    const orderData = {
      items: cart,
      discount: discount,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('checkoutData', JSON.stringify(orderData));
    window.location.href = '/checkout';
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? (subtotal > 5000 ? 0 : 200) : 0;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax - discount;

  return (
    <div>
      {/* Navbar */}
      <nav className="sticky top-0 z-1000 py-4 px-[5%] flex justify-between items-center bg-[rgba(254,249,243,0.95)] backdrop-blur-[20px] shadow-[0_4px_30px_rgba(26,77,46,0.08)]">
        <div className="font-playfair text-3xl font-semibold text-primary tracking-[-0.5px]">
          Giat <span className="text-gold italic">Nourish</span>
        </div>
        <ul className="flex gap-8 list-none items-center">
          <li><Link href="/" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">Home</Link></li>
          <li><Link href="/products" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">Products</Link></li>
          <li><Link href="/cart" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 font-semibold">Cart</Link></li>
          <li><a href="#contact" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">Contact</a></li>
        </ul>
      </nav>

      {/* Page Header */}
      <div className="py-12 px-[5%] text-center bg-white">
        <h1 className="font-playfair text-6xl text-primary mb-2">Shopping Cart</h1>
        <div className="text-gray-600 text-[0.95rem]">
          <Link href="/" className="text-secondary no-underline">Home</Link> / <Link href="/products" className="text-secondary no-underline">Products</Link> / Cart
        </div>
      </div>

      {/* Cart Container */}
      <div className="max-w-[1400px] mx-auto py-12 px-[5%] grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8">
          <div className="flex justify-between items-center mb-8 pb-4 border-b-2 border-cream">
            <h2 className="font-playfair text-3xl text-primary" id="itemCount">
              Your Cart ({cart.length} items)
            </h2>
            <button 
              className="text-red-500 bg-none border-none cursor-pointer text-[0.95rem] font-medium hover:opacity-70 transition-opacity duration-300"
              onClick={clearCart}
            >
              Clear All
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-16 px-8">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="font-playfair text-3xl text-primary mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-8">Add some products to get started!</p>
              <Link href="/products" className="inline-block py-4 px-10 bg-primary text-white border-none rounded-full font-outfit font-medium cursor-pointer no-underline transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div>
              {cart.map(item => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-[120px_1fr_auto] gap-6 p-6 border-b border-[#f0f0f0] hover:bg-cream transition-all duration-300">
                  <div className="w-32 h-32 bg-gradient-135 from-light to-accent rounded-xl flex items-center justify-center text-5xl">
                    {item.icon}
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="text-secondary text-sm font-medium uppercase mb-1">
                        {item.categoryName}
                      </div>
                      <div className="font-playfair text-xl text-primary mb-1">{item.name}</div>
                      <div className="text-gray-600 text-sm leading-relaxed">{item.description}</div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <div className="text-2xl font-semibold text-primary">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                    <div className="flex items-center gap-2 bg-cream rounded-lg p-1">
                      <button 
                        className="w-8 h-8 border-none bg-white rounded-md cursor-pointer text-lg text-primary hover:bg-primary hover:text-white transition-all duration-300"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span className="min-w-10 text-center font-semibold">{item.quantity}</span>
                      <button 
                        className="w-8 h-8 border-none bg-white rounded-md cursor-pointer text-lg text-primary hover:bg-primary hover:text-white transition-all duration-300"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      className="text-red-500 bg-none border-none cursor-pointer text-sm mt-2 hover:opacity-70 transition-opacity duration-300"
                      onClick={() => removeItem(item.id)}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-8 h-fit sticky top-24">
          <h3 className="font-playfair text-2xl text-primary mb-6">Order Summary</h3>
          
          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold" id="subtotal">₹{subtotal.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Shipping</span>
            <span className="font-semibold" id="shipping">
              {shipping === 0 && subtotal > 0 ? 'FREE' : `₹${shipping}`}
            </span>
          </div>
          
          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Tax (18%)</span>
            <span className="font-semibold" id="tax">₹{Math.round(tax).toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Discount</span>
            <span className="font-semibold text-secondary" id="discount">-₹{discount.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between py-4 border-t-2 border-primary mt-4 pt-4">
            <span className="text-xl font-semibold">Total</span>
            <span className="text-3xl font-semibold text-primary" id="total">₹{Math.round(total).toLocaleString()}</span>
          </div>

          <div className="my-6">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Promo code" 
                id="promoInput"
                className="flex-1 py-3 px-4 border-2 border-[#e0e0e0] rounded-lg font-outfit"
              />
              <button 
                className="py-3 px-6 bg-secondary text-white border-none rounded-lg cursor-pointer font-medium hover:bg-primary transition-all duration-300"
                onClick={applyPromo}
              >
                Apply
              </button>
            </div>
          </div>

          <button 
            className="w-full py-4 bg-primary text-white border-none rounded-xl font-outfit font-semibold text-lg cursor-pointer transition-all duration-300 hover:bg-secondary hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(26,77,46,0.3)]"
            onClick={proceedToCheckout}
          >
            Proceed to Checkout
          </button>

          <div className="flex items-center justify-center gap-2 mt-4 text-gray-600 text-sm">
            🔒 Secure Checkout
          </div>
        </div>
      </div>
    </div>
  );
}