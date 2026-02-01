'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [checkoutData, setCheckoutData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('credit');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('checkoutData'));
    if (!data || !data.items || data.items.length === 0) {
      alert('No items in checkout. Redirecting to cart...');
      window.location.href = '/cart';
      return;
    }
    setCheckoutData(data);
  }, []);

  const placeOrder = () => {
    const form = document.getElementById('checkoutForm');
    
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const order = {
      orderId: 'ORD' + Date.now(),
      date: new Date().toISOString(),
      items: checkoutData.items,
      discount: checkoutData.discount || 0,
      paymentMethod: paymentMethod,
      status: 'pending',
      customer: {
        name: 'Customer Name',
        email: 'customer@email.com'
      }
    };

    // Save order
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem('cart');
    localStorage.removeItem('checkoutData');

    // Show success and redirect
    alert('Order placed successfully! Order ID: ' + order.orderId);
    window.location.href = '/';
  };

  if (!checkoutData) return <div>Loading...</div>;

  const subtotal = checkoutData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 200;
  const tax = subtotal * 0.18;
  const discount = checkoutData.discount || 0;
  const total = subtotal + shipping + tax - discount;

  const paymentMethods = [
    { value: 'credit', icon: '💳', name: 'Credit/Debit Card', desc: 'Pay securely with your card' },
    { value: 'upi', icon: '📱', name: 'UPI Payment', desc: 'Pay using UPI apps' },
    { value: 'netbanking', icon: '🏦', name: 'Net Banking', desc: 'Direct bank transfer' },
    { value: 'cod', icon: '💵', name: 'Cash on Delivery', desc: 'Pay when you receive' },
    { value: 'credit_term', icon: '📄', name: 'Credit Terms (B2B)', desc: '30/60/90 days payment terms' }
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="py-4 px-[5%] flex justify-center items-center bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
        <Link href="/" className="font-playfair text-3xl font-semibold text-primary tracking-[-0.5px] no-underline">
          Giat <span className="text-gold italic">Nourish</span>
        </Link>
      </nav>

      {/* Progress Steps */}
      <div className="bg-white py-8 px-[5%] flex justify-center gap-8 border-b-2 border-cream">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-semibold">✓</div>
          <span className="font-medium text-secondary">Cart</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">2</div>
          <span className="font-medium text-primary">Checkout</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-500 flex items-center justify-center font-semibold">3</div>
          <span className="font-medium text-gray-500">Confirmation</span>
        </div>
      </div>

      {/* Checkout Container */}
      <div className="max-w-[1400px] mx-auto py-12 px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div className="bg-white rounded-2xl p-10">
          <form id="checkoutForm">
            {/* Shipping Information */}
            <div className="mb-10">
              <h2 className="font-playfair text-3xl text-primary mb-6 flex items-center gap-2">📦 Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">First Name</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Last Name</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Company Name</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Email Address</label>
                  <input type="email" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Phone Number</label>
                  <input type="tel" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem]">GST Number (Optional)</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" />
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Street Address</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">City</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">State</label>
                  <select className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required>
                    <option value="">Select State</option>
                    <option value="punjab">Punjab</option>
                    <option value="delhi">Delhi</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="tamilnadu">Tamil Nadu</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">PIN Code</label>
                  <input type="text" className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem] required">Country</label>
                  <select className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)]" required>
                    <option value="india">India</option>
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-medium text-dark text-[0.95rem]">Delivery Instructions (Optional)</label>
                  <textarea 
                    className="py-3.5 px-5 border-2 border-[#e0e0e0] rounded-xl font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none focus:shadow-[0_0_0_4px_rgba(79,119,45,0.1)] min-h-[100px] resize-y"
                    placeholder="Any special delivery instructions..."
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className="font-playfair text-3xl text-primary mb-6 flex items-center gap-2">💳 Payment Method</h2>
              <div className="grid gap-4">
                {paymentMethods.map(method => (
                  <label 
                    key={method.value}
                    className={`p-5 border-2 ${paymentMethod === method.value ? 'border-primary bg-[rgba(26,77,46,0.05)]' : 'border-[#e0e0e0]'} rounded-xl flex items-center gap-4 cursor-pointer transition-all duration-300 hover:border-accent hover:bg-cream`}
                  >
                    <input 
                      type="radio" 
                      name="payment" 
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 accent-primary"
                    />
                    <div className="text-3xl">{method.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold mb-1">{method.name}</div>
                      <div className="text-gray-600 text-sm">{method.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-8 h-fit sticky top-6">
          <h3 className="font-playfair text-3xl text-primary mb-6">Order Summary</h3>
          
          <div className="max-h-[300px] overflow-y-auto mb-6">
            {checkoutData.items.map(item => (
              <div key={item.id} className="flex gap-4 py-4 border-b border-[#f0f0f0]">
                <div className="w-16 h-16 bg-gradient-135 from-light to-accent rounded-lg flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-[0.95rem] mb-1">{item.name}</div>
                  <div className="text-gray-600 text-sm">Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold text-primary">₹{(item.price * item.quantity).toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Shipping</span>
            <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          
          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Tax (18%)</span>
            <span className="font-semibold">₹{Math.round(tax).toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
            <span className="text-gray-600">Discount</span>
            <span className="font-semibold text-secondary">-₹{discount.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between py-5 border-t-2 border-primary mt-4">
            <span className="text-xl font-semibold">Total</span>
            <span className="text-3xl text-primary font-semibold">₹{Math.round(total).toLocaleString()}</span>
          </div>

          <button 
            className="w-full py-4 bg-primary text-white border-none rounded-xl font-outfit font-semibold text-lg cursor-pointer transition-all duration-300 hover:bg-secondary hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(26,77,46,0.3)]"
            onClick={placeOrder}
          >
            Place Order
          </button>

          <div className="flex items-center justify-center gap-2 mt-4 text-gray-600 text-sm">
            🔒 Your payment information is secure
          </div>
        </div>
      </div>
    </div>
  );
}