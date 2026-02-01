'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Vanilla Extract Premium',
    category: 'food',
    categoryName: 'Food Ingredients',
    price: 2499,
    unit: 'per liter',
    stock: 'In Stock',
    description: 'Pure vanilla extract sourced from Madagascar',
    icon: '🌾',
    badge: 'Premium'
  },
  {
    id: 2,
    name: 'Citrus Aroma Blend',
    category: 'aroma',
    categoryName: 'Aroma Chemicals',
    price: 1899,
    unit: 'per kg',
    stock: 'In Stock',
    description: 'Fresh citrus fragrance for cosmetics',
    icon: '🍊',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Lavender Essential Oil',
    category: 'oils',
    categoryName: 'Essential Oils',
    price: 3299,
    unit: 'per liter',
    stock: 'Limited Stock',
    description: 'Therapeutic grade lavender oil from France',
    icon: '💜',
    badge: 'Bestseller'
  },
  {
    id: 4,
    name: 'Natural Food Coloring',
    category: 'food',
    categoryName: 'Food Ingredients',
    price: 899,
    unit: 'per 500g',
    stock: 'In Stock',
    description: 'Plant-based natural food coloring',
    icon: '🎨',
    badge: null
  },
  {
    id: 5,
    name: 'Rose Water Absolute',
    category: 'aroma',
    categoryName: 'Aroma Chemicals',
    price: 4299,
    unit: 'per liter',
    stock: 'In Stock',
    description: 'Pure rose water for perfumery',
    icon: '🌹',
    badge: 'Premium'
  },
  {
    id: 6,
    name: 'Peppermint Oil',
    category: 'oils',
    categoryName: 'Essential Oils',
    price: 2799,
    unit: 'per liter',
    stock: 'In Stock',
    description: 'Cooling peppermint essential oil',
    icon: '🌿',
    badge: null
  },
  {
    id: 7,
    name: 'Organic Stevia Extract',
    category: 'food',
    categoryName: 'Food Ingredients',
    price: 1599,
    unit: 'per kg',
    stock: 'In Stock',
    description: 'Natural zero-calorie sweetener',
    icon: '🍃',
    badge: 'Organic'
  },
  {
    id: 8,
    name: 'Sandalwood Fragrance',
    category: 'aroma',
    categoryName: 'Aroma Chemicals',
    price: 5499,
    unit: 'per kg',
    stock: 'Limited Stock',
    description: 'Exotic sandalwood aroma compound',
    icon: '🪵',
    badge: 'Premium'
  },
  {
    id: 9,
    name: 'Tea Tree Oil',
    category: 'oils',
    categoryName: 'Essential Oils',
    price: 2299,
    unit: 'per liter',
    stock: 'In Stock',
    description: 'Antibacterial tea tree essential oil',
    icon: '🌱',
    badge: null
  },
  {
    id: 10,
    name: 'Custom Flavor Blend',
    category: 'custom',
    categoryName: 'Custom Solutions',
    price: 0,
    unit: 'Quote',
    stock: 'Made to Order',
    description: 'Tailored flavor solutions for your needs',
    icon: '⚗️',
    badge: 'Custom'
  },
  {
    id: 11,
    name: 'Cocoa Powder Premium',
    category: 'food',
    categoryName: 'Food Ingredients',
    price: 1299,
    unit: 'per kg',
    stock: 'In Stock',
    description: 'Rich Dutch-processed cocoa powder',
    icon: '🍫',
    badge: null
  },
  {
    id: 12,
    name: 'Jasmine Absolute',
    category: 'aroma',
    categoryName: 'Aroma Chemicals',
    price: 6999,
    unit: 'per kg',
    stock: 'Limited Stock',
    description: 'Precious jasmine flower absolute',
    icon: '🌼',
    badge: 'Premium'
  }
];

export default function ProductsPage() {
  const [cart, setCart] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const updateCartCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  useEffect(() => {
    let filtered = products.filter(product => {
      const matchCategory = category === 'all' || product.category === category;
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
  }, [category, searchTerm, sortBy]);

  return (
    <div>
      {/* Navbar */}
      <nav className="sticky top-0 left-0 right-0 z-1000 py-4 px-[5%] flex justify-between items-center bg-[rgba(254,249,243,0.95)] backdrop-blur-[20px] shadow-[0_4px_30px_rgba(26,77,46,0.08)]">
        <Link href="/" className="font-playfair text-3xl font-semibold text-primary tracking-[-0.5px] no-underline">
          Giat <span className="text-gold italic">Nourish</span>
        </Link>
        <ul className="flex gap-8 list-none items-center">
          <li><Link href="/" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">Home</Link></li>
          <li><Link href="/products" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300 font-semibold">Products</Link></li>
          <li><a href="#about" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">About</a></li>
          <li><a href="#contact" className="no-underline text-dark font-normal text-[0.95rem] hover:text-secondary transition-colors duration-300">Contact</a></li>
          <li>
            <div className="relative cursor-pointer text-2xl" onClick={() => window.location.href='/cart'}>
              🛒
              <span className="absolute -top-2 -right-2 bg-secondary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
                {updateCartCount()}
              </span>
            </div>
          </li>
        </ul>
      </nav>

      {/* Page Header */}
      <div className="py-16 px-[5%] text-center bg-white">
        <h1 className="font-playfair text-5xl text-primary mb-4 tracking-[-1px]">Our Products</h1>
        <p className="text-lg text-[#666] max-w-2xl mx-auto">
          Premium food ingredients and aroma chemicals for your business needs
        </p>
      </div>

      {/* Filters Section */}
      <div className="py-8 px-[5%] bg-white border-b-2 border-cream">
        <div className="max-w-[1400px] mx-auto flex gap-8 items-center flex-wrap">
          <div className="flex items-center gap-4">
            <span className="font-medium text-primary">Category:</span>
            <select 
              className="py-2 px-5 border-2 border-[#e0e0e0] rounded-lg font-outfit text-[0.95rem] bg-white cursor-pointer transition-all duration-300 focus:border-secondary focus:outline-none"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Products</option>
              <option value="food">Food Ingredients</option>
              <option value="aroma">Aroma Chemicals</option>
              <option value="oils">Essential Oils</option>
              <option value="custom">Custom Solutions</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-medium text-primary">Sort by:</span>
            <select 
              className="py-2 px-5 border-2 border-[#e0e0e0] rounded-lg font-outfit text-[0.95rem] bg-white cursor-pointer transition-all duration-300 focus:border-secondary focus:outline-none"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>

          <div className="flex-1 max-w-[400px]">
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full py-3 px-6 border-2 border-[#e0e0e0] rounded-full font-outfit text-[0.95rem] transition-all duration-300 focus:border-secondary focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-12 px-[5%] max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden transition-all duration-400 cursor-pointer border-2 border-transparent hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(26,77,46,0.15)] hover:border-accent">
              <div className="w-full h-64 bg-gradient-135 from-light to-accent flex items-center justify-center text-6xl relative overflow-hidden">
                {product.icon}
                {product.badge && (
                  <div className="absolute top-4 right-4 bg-gold text-white py-2 px-4 rounded-full text-sm font-semibold">
                    {product.badge}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="text-secondary text-sm font-medium uppercase tracking-wider mb-2">
                  {product.categoryName}
                </div>
                <h3 className="font-playfair text-2xl text-primary mb-2">{product.name}</h3>
                <p className="text-[#666] text-sm leading-relaxed mb-4">{product.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-2xl font-semibold text-primary">
                      ₹{product.price > 0 ? product.price.toLocaleString() : 'Custom'}
                    </div>
                    <div className="text-gray-500 text-sm">{product.unit}</div>
                  </div>
                  <div className="text-secondary text-sm font-medium">{product.stock}</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    className="flex-1 py-3 bg-primary text-white border-none rounded-lg font-outfit font-medium cursor-pointer transition-all duration-300 hover:bg-secondary hover:-translate-y-0.5"
                    onClick={() => addToCart(product.id)}
                  >
                    Add to Cart
                  </button>
                  <button className="py-3 px-5 bg-transparent text-primary border-2 border-primary rounded-lg font-outfit font-medium cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white">
                    👁️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}