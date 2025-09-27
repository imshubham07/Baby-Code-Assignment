import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: "AI-Powered Speaking Practice",
      description: "Practice speaking with our advanced AI that provides real-time feedback on pronunciation, fluency, and vocabulary usage.",
      icon: "🎤",
      gradient: "from-blue-500 to-purple-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      title: "Complete Mock Tests",
      description: "Take full-length IELTS mock tests that simulate the real exam experience with detailed performance analytics.",
      icon: "📝",
      gradient: "from-green-500 to-teal-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      title: "AI Band Score Prediction",
      description: "Get accurate band score predictions powered by machine learning algorithms trained on thousands of IELTS responses.",
      icon: "🎯",
      gradient: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      title: "Expert Instructor Support",
      description: "Access to certified IELTS instructors for personalized guidance and one-on-one doubt clearing sessions.",
      icon: "👨‍🏫",
      gradient: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose ExcelIELTS?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive IELTS preparation platform combines cutting-edge AI technology with expert instruction to help you achieve your target score.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} ${feature.borderColor} border-2 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              {/* Icon */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
              </div>

              {/* Content */}
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>

              {/* CTA Button */}
              <div className="mt-6 text-center">
                <button className={`bg-gradient-to-r ${feature.gradient} text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Proven Results</h3>
            <p className="text-xl opacity-90">See what our students have achieved</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="opacity-90">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="opacity-90">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">8.5</div>
              <div className="opacity-90">Average Score</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="opacity-90">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;