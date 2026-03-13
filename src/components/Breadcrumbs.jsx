import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    if (location.pathname === '/' || location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <nav className="flex px-4 py-3 text-gray-400 bg-white border-b border-gray-100 sm:px-6 lg:px-8 dark:bg-gray-900 dark:border-gray-800" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                    <Link to="/home" className="inline-flex items-center text-sm font-medium hover:text-orange-600 dark:hover:text-orange-400">
                        <Home className="w-4 h-4 mr-2" />
                        Home
                    </Link>
                </li>
                {pathnames.map((value, index) => {
                    const last = index === pathnames.length - 1;
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                    return (
                        <li key={to}>
                            <div className="flex items-center">
                                <ChevronRight className="w-4 h-4" />
                                {last ? (
                                    <span className="ml-1 text-sm font-bold text-gray-700 md:ml-2 dark:text-gray-200 capitalize">
                                        {value.replace(/-/g, ' ')}
                                    </span>
                                ) : (
                                    <Link
                                        to={to}
                                        className="ml-1 text-sm font-medium hover:text-orange-600 md:ml-2 dark:hover:text-orange-400 capitalize"
                                    >
                                        {value.replace(/-/g, ' ')}
                                    </Link>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
