import React from 'react';
import { Globe, Code, Brain, Smartphone, Database, Star, Users, Clock, ChevronRight } from 'lucide-react';

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Python Full Stack Development",
      description: "Master Python from basics to advanced web development with Django and Flask",
      icon: <Globe className="h-8 w-8" />,
      duration: "12 weeks",
      students: "15,420",
      rating: 4.9,
      price: "$299",
      level: "Beginner to Advanced",
      topics: ["Python Basics", "Django", "Flask", "APIs", "Database Design"]
    },
    {
      id: 2,
      title: "JavaScript & React Mastery",
      description: "Build modern web applications with JavaScript, React, and Next.js",
      icon: <Code className="h-8 w-8" />,
      duration: "10 weeks",
      students: "12,890",
      rating: 4.8,
      price: "$279",
      level: "Intermediate",
      topics: ["ES6+", "React", "Next.js", "State Management", "Testing"]
    },
    {
      id: 3,
      title: "Data Science with Python",
      description: "Analyze data and build machine learning models with Python",
      icon: <Brain className="h-8 w-8" />,
      duration: "14 weeks",
      students: "8,750",
      rating: 4.9,
      price: "$399",
      level: "Intermediate to Advanced",
      topics: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "TensorFlow"]
    },
    {
      id: 4,
      title: "Mobile App Development",
      description: "Create cross-platform mobile apps with React Native and Flutter",
      icon: <Smartphone className="h-8 w-8" />,
      duration: "8 weeks",
      students: "6,340",
      rating: 4.7,
      price: "$249",
      level: "Intermediate",
      topics: ["React Native", "Flutter", "Dart", "Mobile UI", "App Store"]
    },
    {
      id: 5,
      title: "Database Design & SQL",
      description: "Master database design, SQL queries, and database optimization",
      icon: <Database className="h-8 w-8" />,
      duration: "6 weeks",
      students: "9,120",
      rating: 4.8,
      price: "$199",
      level: "Beginner to Intermediate",
      topics: ["SQL", "PostgreSQL", "MongoDB", "Database Design", "Optimization"]
    },
    {
      id: 6,
      title: "DevOps & Cloud Computing",
      description: "Learn DevOps practices, Docker, Kubernetes, and cloud platforms",
      icon: <Globe className="h-8 w-8" />,
      duration: "10 weeks",
      students: "5,680",
      rating: 4.6,
      price: "$349",
      level: "Advanced",
      topics: ["Docker", "Kubernetes", "AWS", "CI/CD", "Infrastructure"]
    }
  ];

  return (
    <section id="courses" className="py-10 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Learning Path</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto px-4">
            Comprehensive courses designed by industry experts to take you from beginner to professional
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 sm:p-3 rounded-xl text-white">
                    {course.icon}
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                    {course.level}
                  </span>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-tight">{course.title}</h3>
                <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">{course.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                    <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                    <span>{course.rating} rating</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {course.topics.slice(0, 3).map((topic, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {topic}
                      </span>
                    ))}
                    {course.topics.length > 3 && (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        +{course.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl sm:text-2xl font-bold text-gray-900">{course.price}</span>
                  <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105 flex items-center gap-2">
                    <span className="hidden sm:inline">Enroll Now</span>
                    <span className="sm:hidden">Enroll</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;