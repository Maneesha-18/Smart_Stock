import React from 'react';
import {
    BarChart3,
    TrendingUp,
    ShoppingBag,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    Package,
    Clock
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LineElement,
    ArcElement
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

export default function AdminDashboardAnalytics() {
    const stats = [
        { label: 'Total Revenue', value: '₹4,52,890', change: '+12.5%', isUp: true, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Total Orders', value: '1,240', change: '+18.2%', isUp: true, icon: ShoppingBag, color: 'text-orange-600', bg: 'bg-orange-100' },
        { label: 'Total Users', value: '8,432', change: '-2.4%', isUp: false, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Avg Order Value', value: '₹365', change: '+5.1%', isUp: true, icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    const salesData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Weekly Sales',
            data: [65000, 59000, 80000, 81000, 56000, 95000, 105000],
            backgroundColor: 'rgba(234, 88, 12, 0.8)',
            borderRadius: 8,
        }]
    };

    const categoryData = {
        labels: ['Fruits & Veg', 'Dairy', 'Snacks', 'Beverages', 'Others'],
        datasets: [{
            data: [45, 25, 15, 10, 5],
            backgroundColor: [
                '#16a34a',
                '#2563eb',
                '#ea580c',
                '#9333ea',
                '#64748b',
            ],
            borderWidth: 0,
        }]
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-gray-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-gray-500 font-bold text-sm flex items-center gap-2 mt-1 uppercase tracking-widest">
                        <Clock size={14} /> Analytics Overview for the last 7 days
                    </p>
                </div>
                <button className="bg-orange-600 text-white px-6 py-3 rounded-2xl font-black hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95">
                    Generate Report
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color} dark:bg-opacity-10`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-black ${stat.isUp ? 'text-green-600' : 'text-red-500'}`}>
                                {stat.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {stat.change}
                            </div>
                        </div>
                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Chart */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-black text-gray-900 dark:text-white">Sales Revenue</h3>
                        <select className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-orange-500 dark:bg-gray-800 dark:text-white">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-[300px]">
                        <Bar
                            data={salesData}
                            options={{
                                maintainAspectRatio: false,
                                scales: {
                                    y: { grid: { display: false }, ticks: { font: { weight: 'bold' } } },
                                    x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Category Share */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
                    <h3 className="text-lg font-black text-gray-900 mb-8 dark:text-white">Sales by Category</h3>
                    <div className="h-[250px] relative">
                        <Doughnut
                            data={categoryData}
                            options={{
                                maintainAspectRatio: false,
                                plugins: { legend: { position: 'bottom', labels: { font: { weight: 'bold' } } } },
                                cutout: '70%'
                            }}
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-12">
                            <span className="text-xs font-bold text-gray-400 uppercase">Total</span>
                            <span className="text-xl font-black dark:text-white">100%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden dark:bg-gray-900 dark:border-gray-800">
                <div className="p-8 border-b border-gray-100 flex items-center justify-between dark:border-gray-800">
                    <h3 className="text-lg font-black text-gray-900 dark:text-white">Recent Orders</h3>
                    <button className="text-orange-600 font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-[10px] uppercase font-black tracking-widest dark:bg-gray-800">
                                <th className="px-8 py-4">Order ID</th>
                                <th className="px-8 py-4">Customer</th>
                                <th className="px-8 py-4">Status</th>
                                <th className="px-8 py-4">Items</th>
                                <th className="px-8 py-4">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {[
                                { id: '#ORD-987654', user: 'Amit Kumar', status: 'In Transit', count: 4, total: '₹540', color: 'text-orange-600', bg: 'bg-orange-100' },
                                { id: '#ORD-987653', user: 'Priya S.', status: 'Delivered', count: 2, total: '₹320', color: 'text-green-600', bg: 'bg-green-100' },
                                { id: '#ORD-987652', user: 'Rahul V.', status: 'Processing', count: 6, total: '₹1,240', color: 'text-blue-600', bg: 'bg-blue-100' },
                                { id: '#ORD-987651', user: 'Sneha M.', status: 'Delivered', count: 1, total: '₹85', color: 'text-green-600', bg: 'bg-green-100' },
                            ].map((order, i) => (
                                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="px-8 py-5 font-bold text-sm text-gray-900 dark:text-white">{order.id}</td>
                                    <td className="px-8 py-5 font-bold text-sm text-gray-600 dark:text-gray-400">{order.user}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${order.bg} ${order.color} dark:bg-opacity-20`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 font-bold text-sm text-gray-600 dark:text-gray-400">{order.count} Items</td>
                                    <td className="px-8 py-5 font-black text-sm text-gray-900 dark:text-white">{order.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
