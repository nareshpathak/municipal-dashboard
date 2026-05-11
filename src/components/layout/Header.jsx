import React from 'react';
import { Menu, Bell, ChevronDown } from 'lucide-react';

export default function Header({ sidebarOpen, setSidebarOpen }) {
  const currentDate = new Date().toLocaleDateString('hi-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-md text-text-secondary hover:bg-gray-100 hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue md:hidden lg:block mr-2"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden sm:flex flex-col ml-2">
          <h1 className="text-lg font-bold text-text-primary leading-tight">डैशबोर्ड</h1>
          <span className="text-xs text-text-secondary">Dashboard</span>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-6">
        <div className="hidden md:flex items-center text-sm text-text-secondary space-x-4">
          <div className="flex items-center">
            <span className="mr-1">दिनांक :</span>
            <span className="font-medium text-text-primary">{currentDate}</span>
          </div>
          <div className="flex items-center">
            <span className="mr-1">समय :</span>
            <span className="font-medium text-text-primary">{currentTime}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative cursor-pointer hidden sm:block">
            <div className="flex items-center bg-gray-50 border border-border rounded-md px-3 py-1.5 text-sm">
              <span className="mr-2 text-text-primary font-medium">हिंदी</span>
              <ChevronDown size={14} className="text-text-secondary" />
            </div>
          </div>

          <button className="relative p-2 text-text-secondary hover:bg-gray-100 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full border border-white"></span>
          </button>

          <div className="flex items-center cursor-pointer pl-2 border-l border-border">
            <img 
              src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" 
              alt="Admin" 
              className="w-8 h-8 rounded-full border border-gray-200"
            />
            <div className="hidden md:block ml-2 text-left">
              <p className="text-sm font-semibold text-text-primary leading-none">Admin User</p>
              <p className="text-xs text-text-secondary mt-1">Administrator</p>
            </div>
            <ChevronDown size={14} className="text-text-secondary ml-2 hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
