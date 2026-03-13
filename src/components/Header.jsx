import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, MapPin, Menu, User, Home, Moon, Sun, History, Star, Clock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { products } from '../data/products';

export default function Header({ cartItemCount, onOpenCart, onOpenMenu, user, setUser }) {
    const handleLogout = () => {
        setUser(null);
        navigate('/login');
    };
    const { isDarkMode, toggleTheme } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [searchHistory, setSearchHistory] = useState(() => {
        const saved = localStorage.getItem('smartstock_history');
        return saved ? JSON.parse(saved) : [];
    });
    const searchRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        if (query.length > 1) {
            const filtered = products
                .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 6);
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (productName) => {
        setSearchQuery(productName);
        setShowSuggestions(false);
        saveToHistory(productName);
        // navigate(`/search?q=${productName}`);
    };

    const saveToHistory = (query) => {
        const newHistory = [query, ...searchHistory.filter(h => h !== query)].slice(0, 5);
        setSearchHistory(newHistory);
        localStorage.setItem('smartstock_history', JSON.stringify(newHistory));
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm dark:bg-gray-950 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20 gap-4">

                    {/* Logo & Menu - Left */}
                    <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={onOpenMenu}
                                className="bg-orange-600 hover:bg-orange-700 text-white p-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <Menu size={20} />
                            </button>
                            <Link to="/home" className="hidden md:flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors dark:text-gray-300 dark:hover:text-orange-500">
                                <Home size={22} />
                            </Link>
                            <Link to="/home" className="flex flex-col">
                                <span className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight leading-none dark:text-white">
                                    SmartStock<br className="hidden md:block" />
                                    <span className="text-orange-600 text-sm md:text-base font-semibold block md:inline align-top md:ml-1">Enterprise</span>
                                </span>
                            </Link>
                        </div>

                        {/* Delivery Location - Visible only after login */}
                        {user && (
                            <div className="hidden lg:flex flex-col items-start border-l border-gray-200 pl-6 dark:border-gray-800">
                                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Delivery to</span>
                                <div className="flex items-center gap-1 cursor-pointer hover:text-orange-600 transition-colors dark:text-gray-300">
                                    <span className="text-sm font-bold truncate max-w-[150px]">
                                        {user.address ? (user.address.includes(',') ? user.address.split(',').slice(-2).join(',').trim() : user.address) : 'Bangalore'}
                                    </span>
                                    <MapPin size={14} className="text-orange-600" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Search Bar - Center */}
                    <div className="flex-1 max-w-2xl hidden sm:block relative" ref={searchRef}>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                                className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all shadow-inner dark:bg-gray-900 dark:border-gray-800 dark:text-white dark:placeholder-gray-500"
                                placeholder="Search for groceries, vegetables, and more..."
                            />
                        </div>

                        {/* Suggestions Dropdown */}
                        {showSuggestions && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 dark:bg-gray-900 dark:border-gray-800">
                                {suggestions.length > 0 ? (
                                    <ul className="py-2">
                                        <li className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                            <Star size={12} className="text-orange-500" /> Suggestions
                                        </li>
                                        {suggestions.map((p) => (
                                            <li key={p.id}>
                                                <button
                                                    onClick={() => handleSuggestionClick(p.name)}
                                                    className="w-full flex items-center gap-4 px-4 py-3 hover:bg-orange-50 transition-colors text-left dark:hover:bg-gray-800"
                                                >
                                                    <div className="w-10 h-10 bg-gray-100 rounded-lg p-1 border border-gray-100 flex-shrink-0 dark:bg-gray-800 dark:border-gray-700">
                                                        <img src={p.image} alt="" className="w-full h-full object-contain" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-sm dark:text-white truncate">
                                                            {p.name.split(new RegExp(`(${searchQuery})`, 'gi')).map((part, i) =>
                                                                part.toLowerCase() === searchQuery.toLowerCase()
                                                                    ? <span key={i} className="text-orange-600">{part}</span>
                                                                    : part
                                                            )}
                                                        </p>
                                                        <p className="text-xs text-gray-500">{p.category}</p>
                                                    </div>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="px-4 py-8 text-center text-gray-400">
                                        No results for "{searchQuery}"
                                    </div>
                                )}

                                {searchHistory.length > 0 && !searchQuery && (
                                    <div className="border-t border-gray-100 py-2 dark:border-gray-800">
                                        <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                            <Clock size={12} /> Recent Searches
                                        </div>
                                        {searchHistory.map((h, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSuggestionClick(h)}
                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 text-sm text-gray-600 dark:text-gray-400 dark:hover:bg-gray-800"
                                            >
                                                <History size={14} className="text-gray-300" /> {h}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Actions - Right */}
                    <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                        {user ? (
                            <div className="flex items-center gap-3 pl-4 border-l border-gray-100 dark:border-gray-800">
                                <div className="flex flex-col items-end hidden lg:flex">
                                    <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest leading-tight">Member</span>
                                    <span className="text-sm font-black text-gray-900 dark:text-white leading-tight">{user.name}</span>
                                </div>
                                <div className="relative group">
                                    <button 
                                        onClick={() => navigate('/profile')}
                                        className="w-10 h-10 rounded-xl overflow-hidden border-2 border-orange-100 dark:border-gray-800 transition-all hover:border-orange-500 active:scale-95 shadow-sm"
                                    >
                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                    </button>
                                    {/* Minimal Logout Dropdown on Hover */}
                                    <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all transform origin-top-right dark:bg-gray-900 dark:border-gray-800">
                                        <button 
                                            onClick={handleLogout}
                                            className="w-full px-4 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors uppercase tracking-widest dark:hover:bg-red-900/10"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="hidden md:flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium dark:text-gray-400 dark:hover:text-white">
                                <User size={20} />
                                Login
                            </Link>
                        )}

                        <button
                            onClick={onOpenCart}
                            className="relative group bg-orange-600 hover:bg-orange-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-orange-200 active:scale-95 dark:shadow-none"
                        >
                            <ShoppingCart size={20} className="group-hover:animate-bounce" />
                            <span className="font-bold hidden md:inline">Cart</span>
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-950">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Search Bar - Visible only on small screens */}
            <div className="sm:hidden px-4 pb-3">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 dark:bg-gray-900 dark:border-gray-800 dark:text-white"
                        placeholder="Search for items..."
                    />
                </div>
            </div>
        </header>
    );
}
