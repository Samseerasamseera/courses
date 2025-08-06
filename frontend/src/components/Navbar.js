"use client";

import React, { useState } from 'react';
import { Menu, X, Code } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center min-w-0">
            <Code className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400 flex-shrink-0" />
            <span className="ml-2 text-base sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent truncate">
              CodeAcademy Pro
            </span>
          </div>
          
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-2 xl:space-x-4">
              <a href="#home" className="hover:text-blue-400 px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="#courses" className="hover:text-blue-400 px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors">Courses</a>
              <a href="#about" className="hover:text-blue-400 px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
              <a href="#contact" className="hover:text-blue-400 px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-3 xl:px-4 py-2 rounded-lg text-xs xl:text-sm font-medium transition-all transform hover:scale-105">
                Enroll Now
              </button>
            </div>
          </div>
          
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-1">
              {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="lg:hidden">
          <div className="px-3 pt-2 pb-3 space-y-1 sm:px-4 bg-gray-800">
            <a href="#home" className="block hover:text-blue-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#courses" className="block hover:text-blue-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium" onClick={() => setIsOpen(false)}>Courses</a>
            <a href="#about" className="block hover:text-blue-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium" onClick={() => setIsOpen(false)}>About</a>
            <a href="#contact" className="block hover:text-blue-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium" onClick={() => setIsOpen(false)}>Contact</a>
            <button className="w-full mt-2 bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg text-sm font-medium" onClick={() => setIsOpen(false)}>
              Enroll Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;