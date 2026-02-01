'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        const storedOrders = JSON.parse(localStorage.getItem('orders')) || [
            {
                orderId: 'ORD1001',
                customer: 'ABC Foods Pvt Ltd',
                date: '2024-01-30',
                total: 45600,
                status: 'pending'
            },
            {
                orderId: 'ORD1002',
                customer: 'XYZ Industries',
                date: '2024-01-30',
                total: 78900,
                status: 'processing'
            },
            {
                orderId: 'ORD1003',
                customer: 'Premium Fragrances Co',
                date: '2024-01-29',
                total: 125000,
                status: 'shipped'
            },
            {
                orderId: 'ORD1004',
                customer: 'Natural Foods Ltd',
                date: '2024-01-29',
                total: 34500,
                status: 'delivered'
            },
            {
                orderId: 'ORD1005',
                customer: 'Aroma Solutions',
                date: '2024-01-28',
                total: 56700,
                status: 'processing'
            }
        ];
        setOrders(storedOrders);
    };

    const stats = [
        {
            icon: '💰',
            label: 'Total Revenue',
            value: '₹12.5L',
            change: '↑ 12.5% from last month',
            negative: false
        },
        {
            icon: '📦',
            label: 'Total Orders',
            value: '1,247',
            change: '↑ 8.3% from last month',
            negative: false
        },
        {
            icon: '⏳',
            label: 'Pending Orders',
            value: '23',
            change: '↓ 5 from yesterday',
            negative: true
        },
        {
            icon: '👥',
            label: 'Active Customers',
            value: '846',
            change: '↑ 15.2% from last month',
            negative: false
        }
    ];

    const getStatusClass = (status) => {
        switch (status) {
            case 'pending': return 'bg-[#FFF3E0] text-[#F57C00]';
            case 'processing': return 'bg-[#E3F2FD] text-[#1976D2]';
            case 'shipped': return 'bg-[#E8F5E9] text-[#388E3C]';
            case 'delivered': return 'bg-[#F3E5F5] text-[#7B1FA2]';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const viewOrder = (orderId) => {
        window.location.href = `/admin/orders?order=${orderId}`;
    };

    return (
        <div className="flex">
            {/* Sidebar */}
            <div className="w-72 bg-primary text-white h-screen fixed left-0 top-0 overflow-y-auto">
                <div className="p-8 border-b border-white/10">
                    <div className="font-playfair text-2xl font-semibold tracking-[-0.5px]">
                        Giat <span className="text-light italic">Nourish</span>
                    </div>
                    <div className="text-sm opacity-80 mt-2">Admin Panel</div>
                </div>
                <nav className="py-4">
                    <Link href="/admin" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-light hover:bg-white/10 active:bg-white/10 active:border-light bg-white/10 border-l-4">
                        <span className="text-xl">📊</span>
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/admin/orders" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">📦</span>
                        <span>Orders</span>
                    </Link>
                    <Link href="/admin/prepare" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">⚙️</span>
                        <span>Prepare Orders</span>
                    </Link>
                    <Link href="#products" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">🏷️</span>
                        <span>Products</span>
                    </Link>
                    <Link href="#customers" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">👥</span>
                        <span>Customers</span>
                    </Link>
                    <Link href="#analytics" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">📈</span>
                        <span>Analytics</span>
                    </Link>
                    <Link href="#settings" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">⚙️</span>
                        <span>Settings</span>
                    </Link>
                    <Link href="/" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span className="text-xl">🏠</span>
                        <span>Back to Site</span>
                    </Link>
                </nav>
            </div>

            {/* Main Content */}
            <div className="ml-72 flex-1 p-8">
                {/* Top Bar */}
                <div className="bg-white p-6 rounded-2xl mb-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex justify-between items-center">
                    <h1 className="font-playfair text-3xl text-primary">Dashboard Overview</h1>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="font-semibold">Admin User</div>
                            <div className="text-sm text-gray-600">Administrator</div>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-gradient-135 from-primary to-secondary flex items-center justify-center text-white font-semibold">
                            AU
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(26,77,46,0.1)]">
                            <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 ${index === 0 ? 'bg-gradient-135 from-[#4CAF50] to-[#81C784]' :
                                    index === 1 ? 'bg-gradient-135 from-[#2196F3] to-[#64B5F6]' :
                                        index === 2 ? 'bg-gradient-135 from-[#FF9800] to-[#FFB74D]' :
                                            'bg-gradient-135 from-[#9C27B0] to-[#BA68C8]'
                                }`}>
                                {stat.icon}
                            </div>
                            <div className="text-gray-600 text-sm mb-2">{stat.label}</div>
                            <div className="font-playfair text-3xl font-semibold text-primary mb-2">{stat.value}</div>
                            <div className={`text-sm font-medium ${stat.negative ? 'text-red-500' : 'text-green-500'}`}>
                                {stat.change}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white p-8 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                        <div className="mb-6">
                            <div className="font-playfair text-2xl text-primary mb-1">Sales Overview</div>
                            <div className="text-gray-600 text-sm">Monthly sales performance</div>
                        </div>
                        <div className="h-72 bg-gradient-135 from-cream to-light rounded-xl flex items-center justify-center text-gray-600">
                            📊 Sales Chart (Line/Bar graph showing monthly trends)
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                        <div className="mb-6">
                            <div className="font-playfair text-2xl text-primary mb-1">Top Products</div>
                            <div className="text-gray-600 text-sm">Best selling items</div>
                        </div>
                        <div className="h-72 bg-gradient-135 from-cream to-light rounded-xl flex items-center justify-center text-gray-600">
                            📈 Product Distribution (Pie chart)
                        </div>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white p-8 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-playfair text-2xl text-primary">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-secondary font-medium no-underline hover:text-primary transition-colors duration-300">
                            View All →
                        </Link>
                    </div>

                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Order ID</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Customer</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Date</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Total</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Status</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.slice(0, 5).map((order, index) => (
                                <tr key={index} className="hover:bg-cream">
                                    <td className="p-4 font-semibold text-primary">{order.orderId}</td>
                                    <td className="p-4">{order.customer?.name || 'Customer Name'}</td>
                                    <td className="p-4">{new Date(order.date).toLocaleDateString()}</td>
                                    <td className="p-4">₹{order.total ? order.total.toLocaleString() : '0'}</td>
                                    <td className="p-4">
                                        <span className={`px-4 py-2 rounded-full text-sm font-medium inline-block ${getStatusClass(order.status)}`}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            className="px-4 py-2 bg-primary text-white border-none rounded-lg cursor-pointer text-sm transition-all duration-300 hover:bg-secondary"
                                            onClick={() => viewOrder(order.orderId)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <style jsx>{`
        .bg-gradient-135 {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
        }
        .z-1000 { z-index: 1000; }
      `}</style>
        </div>
    );
}