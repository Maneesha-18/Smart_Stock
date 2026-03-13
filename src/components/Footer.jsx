import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 sm:py-16 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                    {/* Company */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold text-lg mb-4">Company</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                            <li><Link to="/team" className="hover:text-white transition-colors">Team</Link></li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold text-lg mb-4">Help & Support</h3>
                        <ul className="space-y-3">
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
                            <li><Link to="/customer-support" className="hover:text-white transition-colors">Customer Support</Link></li>
                            <li><Link to="/delivery-info" className="hover:text-white transition-colors">Delivery Info</Link></li>
                            <li><Link to="/returns" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-4">
                        <h3 className="text-white font-bold text-lg mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                            <li><Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                            <li><Link to="/security" className="hover:text-white transition-colors">Security</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4 col-span-2 md:col-span-1">
                        <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
                        <div className="space-y-3 text-sm">
                            <p className="flex items-start gap-3">
                                <span className="font-bold text-orange-500">Email:</span>
                                <a href="mailto:support@smartstock.com" className="hover:text-white transition-colors">support@smartstock.com</a>
                            </p>
                            <p className="flex items-start gap-3">
                                <span className="font-bold text-orange-500">Phone:</span>
                                <span>1-800-456-7890</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <span className="font-bold text-orange-500">Address:</span>
                                <span className="leading-relaxed">123 Market Street, Suite 400<br />Bangalore, Karnataka 560001</span>
                            </p>
                        </div>
                    </div>

                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold tracking-tight text-white leading-none">
                            SmartStock<span className="text-orange-500 text-base font-semibold ml-1">Enterprise</span>
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 text-center md:text-left">
                        © {new Date().getFullYear()} SmartStock Enterprise. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
