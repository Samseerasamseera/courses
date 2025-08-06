import React from 'react';
import { BookOpen, Users, Award, Code, Star } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of real-world experience"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Support",
      description: "Join a vibrant community of learners and get help when you need it"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Certificates",
      description: "Earn industry-recognized certificates upon course completion"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Hands-on Projects",
      description: "Build real-world projects that showcase your skills to employers"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">CodeAcademy Pro</span>?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're committed to providing the highest quality programming education that prepares you for success in the tech industry.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl text-white flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Success Stories</h3>
              <div className="space-y-6">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm mb-2">"Amazing course! Landed my dream job as a Full Stack Developer"</p>
                  <p className="text-xs opacity-80">- Sarah Johnson</p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm mb-2">"Best investment I made in my career. Highly recommended!"</p>
                  <p className="text-xs opacity-80">- Mike Chen</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;