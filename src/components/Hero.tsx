import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-primary-50 to-secondary-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Achieve Your Dream
              <span className="text-primary-600 block">IELTS Score</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get expert guidance, practice with AI-powered tests, and join thousands of students who achieved their target IELTS score with our comprehensive training program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg shadow-lg">
                Start Free Trial
              </button>
              <button className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-lg hover:bg-primary-50 transition-colors font-semibold text-lg">
                View Courses
              </button>
            </div>
            
            {/* Statistics */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">95%</div>
                <div className="text-gray-600 text-sm">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10k+</div>
                <div className="text-gray-600 text-sm">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">8.5</div>
                <div className="text-gray-600 text-sm">Avg Score</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image/Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl p-6">
                {/* Mock IELTS Score Card */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">IELTS Score Report</h3>
                  <div className="text-4xl font-bold text-primary-600 mb-4">8.5</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Listening</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{width: '90%'}}></div>
                      </div>
                      <span className="font-semibold">9.0</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Reading</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="font-semibold">8.5</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Writing</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{width: '80%'}}></div>
                      </div>
                      <span className="font-semibold">8.0</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Speaking</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-primary-500 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                      <span className="font-semibold">8.5</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Target Achieved! 🎉
                  </span>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-secondary-200 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary-200 rounded-full opacity-60 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;