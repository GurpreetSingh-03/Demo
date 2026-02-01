'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const sampleOrders = [
            {
                orderId: 'ORD1001',
                customer: { name: 'ABC Foods Pvt Ltd', email: 'contact@abcfoods.com' },
                date: new Date().toISOString(),
                status: 'pending',
                items: [
                    { id: 1, name: 'Vanilla Extract Premium', icon: '🌾', quantity: 2, price: 2499 },
                    { id: 2, name: 'Citrus Aroma Blend', icon: '🍊', quantity: 1, price: 1899 }
                ]
            },
            {
                orderId: 'ORD1002',
                customer: { name: 'XYZ Industries', email: 'orders@xyzind.com' },
                date: new Date(Date.now() - 86400000).toISOString(),
                status: 'processing',
                items: [
                    { id: 3, name: 'Lavender Essential Oil', icon: '💜', quantity: 3, price: 3299 }
                ]
            },
            {
                orderId: 'ORD1003',
                customer: { name: 'Premium Fragrances Co', email: 'info@premiumfrag.com' },
                date: new Date(Date.now() - 172800000).toISOString(),
                status: 'shipped',
                items: [
                    { id: 5, name: 'Rose Water Absolute', icon: '🌹', quantity: 5, price: 4299 }
                ]
            }
        ];

        const storedOrders = JSON.parse(localStorage.getItem('orders')) || [];
        const allOrders = [...sampleOrders, ...storedOrders];
        setOrders(allOrders);
        setFilteredOrders(allOrders);
    }, []);

    const calculateOrderTotal = (order) => {
        if (!order.items) return 0;
        const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 5000 ? 0 : 200;
        const tax = subtotal * 0.18;
        const discount = order.discount || 0;
        return Math.round(subtotal + shipping + tax - discount);
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'pending': return 'bg-[#FFF3E0] text-[#F57C00]';
            case 'processing': return 'bg-[#E3F2FD] text-[#1976D2]';
            case 'shipped': return 'bg-[#E8F5E9] text-[#388E3C]';
            case 'delivered': return 'bg-[#F3E5F5] text-[#7B1FA2]';
            case 'cancelled': return 'bg-[#FFEBEE] text-[#C62828]';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const viewOrder = (order) => {
        setSelectedOrder(order);
        document.getElementById('orderModal').classList.remove('hidden');
    };

    const closeModal = () => {
        setSelectedOrder(null);
        document.getElementById('orderModal').classList.add('hidden');
    };

    const prepareOrder = (orderId) => {
        localStorage.setItem('prepareOrderId', orderId);
        window.location.href = '/admin/prepare';
    };

    const filterOrders = () => {
        let filtered = orders.filter(order => {
            const matchStatus = statusFilter === 'all' || order.status === statusFilter;

            // Handle customer as both string and object
            const customerName = typeof order.customer === 'object' ?
                order.customer?.name || '' :
                order.customer || '';

            const matchSearch = order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                customerName.toLowerCase().includes(searchTerm.toLowerCase());

            return matchStatus && matchSearch;
        });
        setFilteredOrders(filtered);
    };

    useEffect(() => {
        filterOrders();
    }, [statusFilter, searchTerm, orders]);

    return (
        <div className="flex">
            {/* Sidebar */}
            <div className="w-72 bg-primary text-white h-screen fixed left-0 top-0 overflow-y-auto">
                <div className="p-8 border-b border-white/10">
                    <div className="font-playfair text-2xl font-semibold">
                        Giat <span className="text-light italic">Nourish</span>
                    </div>
                </div>
                <nav className="py-4">
                    <Link href="/admin" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>📊</span> Dashboard
                    </Link>
                    <Link href="/admin/orders" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-light hover:bg-white/10 bg-white/10 border-l-4">
                        <span>📦</span> Orders
                    </Link>
                    <Link href="/admin/prepare" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>⚙️</span> Prepare Orders
                    </Link>
                    <Link href="#products" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>🏷️</span> Products
                    </Link>
                    <Link href="#customers" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>👥</span> Customers
                    </Link>
                    <Link href="/" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>🏠</span> Back to Site
                    </Link>
                </nav>
            </div>

            {/* Main Content */}
            <div className="ml-72 flex-1 p-8">
                {/* Top Bar */}
                <div className="bg-white p-6 rounded-2xl mb-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                    <h1 className="font-playfair text-3xl text-primary">Orders Management</h1>
                </div>

                {/* Filters Bar */}
                <div className="bg-white p-6 rounded-2xl mb-8 flex gap-6 items-center flex-wrap">
                    <div className="flex items-center gap-2">
                        <span>Status:</span>
                        <select
                            className="py-2 px-4 border-2 border-[#e0e0e0] rounded-lg font-outfit bg-white cursor-pointer"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Orders</option>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    <div className="flex-1 max-w-[300px]">
                        <input
                            type="text"
                            placeholder="Search by Order ID or Customer..."
                            className="w-full py-2 px-4 border-2 border-[#e0e0e0] rounded-lg font-outfit"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Orders Table */}
                <div className="bg-white rounded-2xl p-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Order ID</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Customer</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Date</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Items</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Total</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Status</th>
                                <th className="text-left p-4 bg-cream font-semibold text-primary border-b-2 border-[#e0e0e0]">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-12">
                                        No orders found
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map(order => {
                                    const total = calculateOrderTotal(order);
                                    const itemCount = order.items ? order.items.reduce((sum, item) => sum + item.quantity, 0) : 0;

                                    return (
                                        <tr key={order.orderId} className="hover:bg-cream">
                                            <td className="p-4 font-semibold text-primary">{order.orderId}</td>
                                            <td className="p-4">
                                                {typeof order.customer === 'object'
                                                    ? (order.customer?.name || 'Customer Name')
                                                    : order.customer || 'Customer Name'
                                                }
                                            </td>
                                            <td className="p-4">{new Date(order.date).toLocaleDateString()}</td>
                                            <td className="p-4">{itemCount} items</td>
                                            <td className="p-4">₹{total.toLocaleString()}</td>
                                            <td className="p-4">
                                                <span className={`px-4 py-2 rounded-full text-sm font-medium inline-block ${getStatusClass(order.status)}`}>
                                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        className="px-4 py-2 bg-primary text-white border-none rounded-lg cursor-pointer text-sm hover:bg-secondary transition-all duration-300"
                                                        onClick={() => viewOrder(order)}
                                                    >
                                                        View
                                                    </button>
                                                    {order.status === 'pending' && (
                                                        <button
                                                            className="px-4 py-2 bg-secondary text-white border-none rounded-lg cursor-pointer text-sm hover:bg-primary transition-all duration-300"
                                                            onClick={() => prepareOrder(order.orderId)}
                                                        >
                                                            Prepare
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Details Modal */}
            {/* Order Details Modal */}
            <div
                id="orderModal"
                className="hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            >
                <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-cream">
                        <h2 className="font-playfair text-3xl text-primary">Order Details</h2>
                        <button
                            className="bg-transparent border-none text-3xl cursor-pointer text-gray-600 hover:text-primary transition-colors duration-300"
                            onClick={closeModal}
                        >
                            ×
                        </button>
                    </div>

                    {selectedOrder && (
                        <div>
                            <div className="mb-6">
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600 font-medium">Order ID:</span>
                                    <span className="font-semibold">{selectedOrder.orderId}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600 font-medium">Customer:</span>
                                    <span className="font-semibold">
                                        {typeof selectedOrder.customer === 'object'
                                            ? (selectedOrder.customer?.name || 'Customer Name')
                                            : selectedOrder.customer || 'Customer Name'
                                        }
                                    </span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600 font-medium">Email:</span>
                                    <span className="font-semibold">{selectedOrder.email || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600 font-medium">Date:</span>
                                    <span className="font-semibold">{new Date(selectedOrder.date).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600 font-medium">Status:</span>
                                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusClass(selectedOrder.status)}`}>
                                        {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                                    </span>
                                </div>
                            </div>

                            <h3 className="my-6 text-primary font-semibold text-xl">Order Items</h3>
                            <div className="mb-6">
                                {selectedOrder.items.map((item, index) => (
                                    <div key={index} className="flex gap-4 p-4 bg-cream rounded-lg mb-3">
                                        <div className="text-3xl">{item.icon}</div>
                                        <div className="flex-1">
                                            <div className="font-semibold mb-1">{item.name}</div>
                                            <div className="text-sm text-gray-600">Quantity: {item.quantity} × ₹{item.price.toLocaleString()}</div>
                                        </div>
                                        <div className="font-semibold text-primary">
                                            ₹{(item.price * item.quantity).toLocaleString()}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-6 border-t-2 border-cream">
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600">Subtotal:</span>
                                    <span className="font-semibold">
                                        ₹{selectedOrder.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}
                                    </span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600">Shipping:</span>
                                    <span className="font-semibold">FREE</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                    <span className="text-gray-600">Tax (18%):</span>
                                    <span className="font-semibold">
                                        ₹{Math.round(selectedOrder.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.18).toLocaleString()}
                                    </span>
                                </div>
                                {selectedOrder.discount > 0 && (
                                    <div className="flex justify-between py-3 border-b border-[#f0f0f0]">
                                        <span className="text-gray-600">Discount:</span>
                                        <span className="font-semibold text-secondary">-₹{selectedOrder.discount.toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="flex justify-between py-4 mt-4 pt-4 border-t-2 border-primary">
                                    <span className="text-xl font-semibold">Total:</span>
                                    <span className="text-2xl text-primary font-semibold">
                                        ₹{calculateOrderTotal(selectedOrder).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
        .z-1000 { z-index: 1000; }
      `}</style>
        </div>
    );
}