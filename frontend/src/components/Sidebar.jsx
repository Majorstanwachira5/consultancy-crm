import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, BookOpen, Award, BarChart2, Settings, User } from 'lucide-react';

const Sidebar = () => {
    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl transition-all duration-300 hover:bg-green-50 hover:text-green-600 ${
            isActive ? 'bg-green-100 text-green-700 font-semibold shadow-sm' : ''
        }`;

    return (
        <aside className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-100 flex flex-col z-50 shadow-lg">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
                    O
                </div>
                <span className="text-xl font-bold text-gray-800 tracking-tight">OohOkay CRM</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-4 mb-2 mt-2">Menu</div>
                <NavLink to="/" className={linkClass}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/content" className={linkClass}>
                    <FileText size={20} />
                    <span>Content</span>
                </NavLink>
                <NavLink to="/resources" className={linkClass}>
                    <BookOpen size={20} />
                    <span>Resources</span>
                </NavLink>
                <NavLink to="/certifications" className={linkClass}>
                    <Award size={20} />
                    <span>Certifications</span>
                </NavLink>
                <NavLink to="/analytics" className={linkClass}>
                    <BarChart2 size={20} />
                    <span>Analytics</span>
                </NavLink>

                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-4 mb-2 mt-8">System</div>
                <NavLink to="/settings" className={linkClass}>
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-md">
                        <User size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-800 truncate">Admin User</p>
                        <p className="text-xs text-gray-500 truncate">admin@oohokay.com</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
