'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPrepare() {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        const sampleOrders = [
            {
                orderId: 'ORD1001',
                customer: { name: 'ABC Foods Pvt Ltd', email: 'contact@abcfoods.com' },
                date: new Date().toISOString(),
                status: 'pending',
                items: [
                    { id: 1, name: 'Vanilla Extract Premium', icon: '🌾', quantity: 2, price: 2499, prepared: false },
                    { id: 2, name: 'Citrus Aroma Blend', icon: '🍊', quantity: 1, price: 1899, prepared: false }
                ]
            },
            {
                orderId: 'ORD1006',
                customer: { name: 'Natural Products Inc', email: 'info@naturalproducts.com' },
                date: new Date(Date.now() - 3600000).toISOString(),
                status: 'pending',
                items: [
                    { id: 4, name: 'Natural Food Coloring', icon: '🎨', quantity: 3, price: 899, prepared: false },
                    { id: 6, name: 'Peppermint Oil', icon: '🌿', quantity: 2, price: 2799, prepared: false },
                    { id: 7, name: 'Organic Stevia Extract', icon: '🍃', quantity: 1, price: 1599, prepared: false }
                ]
            },
            {
                orderId: 'ORD1007',
                customer: { name: 'Flavor House Ltd', email: 'orders@flavorhouse.com' },
                date: new Date(Date.now() - 7200000).toISOString(),
                status: 'pending',
                items: [
                    { id: 11, name: 'Cocoa Powder Premium', icon: '🍫', quantity: 5, price: 1299, prepared: false }
                ]
            }
        ];
        const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]').filter(o => o.status === 'pending');
        const allOrders = storedOrders.length === 0 ? sampleOrders : storedOrders;
        setOrders(allOrders);

        const prepareOrderId = localStorage.getItem('prepareOrderId');
        if (prepareOrderId && !selectedOrder) {
            const order = allOrders.find(o => o.orderId === prepareOrderId);
            if (order) {
                setSelectedOrder(order);
                localStorage.removeItem('prepareOrderId');
            }
        }
    }, [selectedOrder]);

    const selectOrder = (order) => {
        setSelectedOrder(order);
    };

    const toggleItemPrepared = (index) => {
        setSelectedOrder(prev => {
            const updated = { ...prev };
            updated.items[index].prepared = !updated.items[index].prepared;
            return updated;
        });
    };

    const updateStatus = (status) => {
        setSelectedOrder(prev => ({ ...prev, status }));
    };

    const saveProgress = () => {
        // Save to localStorage
        let allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        const index = allOrders.findIndex(o => o.orderId === selectedOrder.orderId);

        if (index !== -1) {
            allOrders[index] = selectedOrder;
        } else {
            allOrders.push(selectedOrder);
        }

        localStorage.setItem('orders', JSON.stringify(allOrders));
        alert('Progress saved successfully!');
    };

    const markAsReady = () => {
        const allPrepared = selectedOrder.items.every(item => item.prepared);

        if (!allPrepared) {
            alert('Please complete all items before marking as ready!');
            return;
        }

        if (confirm(`Mark order ${selectedOrder.orderId} as ready to ship?`)) {
            const updatedOrder = { ...selectedOrder, status: 'shipped', shippedDate: new Date().toISOString() };

            // Save to localStorage
            let allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            const index = allOrders.findIndex(o => o.orderId === selectedOrder.orderId);

            if (index !== -1) {
                allOrders[index] = updatedOrder;
            }

            localStorage.setItem('orders', JSON.stringify(allOrders));

            // Remove from pending orders
            setOrders(prev => prev.filter(o => o.orderId !== selectedOrder.orderId));
            setSelectedOrder(null);

            alert('Order marked as shipped!');
        }
    };

    const getTimeAgo = (date) => {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);

        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return Math.floor(seconds / 60) + ' min ago';
        if (seconds < 86400) return Math.floor(seconds / 3600) + ' hours ago';
        return Math.floor(seconds / 86400) + ' days ago';
    };

    const preparedCount = selectedOrder ? selectedOrder.items.filter(item => item.prepared).length : 0;
    const totalCount = selectedOrder ? selectedOrder.items.length : 0;
    const progress = totalCount > 0 ? (preparedCount / totalCount) * 100 : 0;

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
                    <Link href="/admin/orders" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/10 hover:border-light">
                        <span>📦</span> Orders
                    </Link>
                    <Link href="/admin/prepare" className="flex items-center gap-4 py-4 px-8 text-white no-underline transition-all duration-300 border-l-4 border-light hover:bg-white/10 bg-white/10 border-l-4">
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
                    <h1 className="font-playfair text-3xl text-primary mb-2">Order Preparation</h1>
                    <p className="text-gray-600">Select an order to begin preparation</p>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Pending Orders */}
                    <div className="bg-white rounded-2xl p-8">
                        <h2 className="font-playfair text-2xl text-primary mb-6 flex items-center gap-2">⏳ Pending Orders</h2>
                        {/* In the Pending Orders section */}
                        <div className="max-h-[600px] overflow-y-auto">
                            {orders.length === 0 ? (
                                <div className="text-center py-12 text-gray-600">
                                    <div className="text-5xl mb-4">✅</div>
                                    <p>No pending orders!</p>
                                </div>
                            ) : (
                                orders.map(order => {
                                    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
                                    const timeAgo = getTimeAgo(order.date);

                                    return (
                                        <div
                                            key={order.orderId}
                                            className={`p-6 border-2 ${selectedOrder && selectedOrder.orderId === order.orderId ? 'border-primary bg-[rgba(26,77,46,0.05)]' : 'border-[#e0e0e0]'} rounded-xl mb-4 cursor-pointer transition-all duration-300 hover:border-accent hover:bg-cream`}
                                            onClick={() => selectOrder(order)}
                                        >
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="font-semibold text-lg text-primary">{order.orderId}</span>
                                                <span className="text-sm text-gray-600">{timeAgo}</span>
                                            </div>
                                            <div className="font-medium mb-2">
                                                {typeof order.customer === 'object'
                                                    ? (order.customer?.name || 'Customer Name')
                                                    : order.customer || 'Customer Name'
                                                }
                                            </div>
                                            <div className="text-sm text-gray-600">{itemCount} items to prepare</div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Preparation Panel */}
                    <div className="bg-white rounded-2xl p-8 sticky top-8">
                        <h2 className="font-playfair text-2xl text-primary mb-6 flex items-center gap-2">📋 Preparation Checklist</h2>
                        {!selectedOrder ? (
                            <div className="text-center py-12 text-gray-600">
                                <div className="text-6xl mb-4">📦</div>
                                <p>Select an order to start preparation</p>
                            </div>
                        ) : (
                            <div>
                                <div className="mb-6 pb-4 border-b-2 border-cream">
                                    <div className="font-semibold text-lg mb-1">{selectedOrder.orderId}</div>
                                    <div className="text-gray-600">
                                        {typeof selectedOrder.customer === 'object'
                                            ? (selectedOrder.customer?.name || 'Customer Name')
                                            : selectedOrder.customer || 'Customer Name'
                                        }
                                    </div>
                                </div>
                                {/* Rest of the code remains the same... */}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}