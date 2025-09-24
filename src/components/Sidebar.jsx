import React from 'react';
import { NavLink } from 'react-router-dom';
import { Calendar, Clock, Home, Settings, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Calendar, label: 'Appointments', path: '/appointments/250903085907172' },
    { icon: Clock, label: 'Schedule', path: '/schedule' },
    { icon: BookOpen, label: 'Resources', path: '/resources' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-16 h-full w-64 bg-white shadow-sm border-r border-gray-200 z-40"
    >
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.path}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </motion.div>
            );
          })}
        </nav>
        
        <div className="mt-8 p-4 bg-green-50 rounded-lg">
          <h3 className="text-sm font-semibold text-green-800 mb-2">Quick Tip</h3>
          <p className="text-xs text-green-700">
            Schedule your appointments in advance to secure your preferred time slots.
          </p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;