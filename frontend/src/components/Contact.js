"use client";
import React, { useState } from 'react';
import { Globe, Users } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-10 sm:py-16 lg:py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ready to Start Your <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Journey</span>?
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300">Join thousands of students who have transformed their careers</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          <div className="order-2 lg:order-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center lg:text-left">Get in Touch</h3>
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start">
                <div className="bg-blue-500 p-2 sm:p-3 rounded-lg">
                  <Globe className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-medium text-sm sm:text-base">Email</p>
                  <p className="text-gray-300 text-sm sm:text-base">info@codeacademypro.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start">
                <div className="bg-purple-500 p-2 sm:p-3 rounded-lg">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-medium text-sm sm:text-base">Support</p>
                  <p className="text-gray-300 text-sm sm:text-base">24/7 Student Support</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="space-y-3 sm:space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-white text-sm sm:text-base"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-white text-sm sm:text-base"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-white text-sm sm:text-base resize-none"
                ></textarea>
              </div>
              <button 
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all text-sm sm:text-base"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;