import React from 'react';
import { Users, Star, Award, Play } from 'lucide-react';

const Home = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white flex items-center relative overflow-hidden pt-14 sm:pt-16">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              Master <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Programming</span> Skills
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Learn from industry experts and build real-world projects with our comprehensive programming courses
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all transform hover:scale-105 shadow-2xl">
                Start Learning
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all flex items-center gap-2 justify-center">
                <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                Watch Demo
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm justify-center lg:justify-start">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400" />
                <span>50,000+ Students</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-green-400" />
                <span>Certified</span>
              </div>
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <div className="bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-2xl border border-gray-700 max-w-md mx-auto lg:max-w-none">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-green-400 font-mono text-xs sm:text-sm overflow-x-auto">
                <div>def learn_programming():</div>
                <div className="ml-4">courses = ["Python", "JavaScript", "React"]</div>
                <div className="ml-4">for course in courses:</div>
                <div className="ml-8">master_skill(course)</div>
                <div className="ml-4">return "Success!"</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;