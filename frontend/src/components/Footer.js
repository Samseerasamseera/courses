import React from 'react';
import { Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start mb-3 sm:mb-4">
              <Code className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
              <span className="ml-2 text-lg sm:text-xl font-bold">CodeAcademy Pro</span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Empowering the next generation of developers with world-class programming education.
            </p>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Courses</h3>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Python</a></li>
              <li><a href="#" className="hover:text-white transition-colors">JavaScript</a></li>
              <li><a href="#" className="hover:text-white transition-colors">React</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Science</a></li>
            </ul>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Company</h3>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Support</h3>
            <ul className="space-y-1 sm:space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 CodeAcademy Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;