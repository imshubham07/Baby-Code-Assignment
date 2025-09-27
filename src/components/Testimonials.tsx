import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United States",
      score: "8.5",
      image: "👩‍💼",
      review: "ExcelIELTS transformed my preparation completely. The AI-powered speaking practice helped me overcome my fear of speaking, and I achieved my target score of 8.5! The instructors were incredibly supportive throughout my journey.",
      previousScore: "6.5",
      improvement: "+2.0"
    },
    {
      name: "Raj Patel",
      country: "India",
      score: "9.0",
      image: "👨‍💻",
      review: "The mock tests were exactly like the real IELTS exam. The detailed feedback on my writing tasks helped me understand where I was going wrong. Highly recommend ExcelIELTS to anyone serious about IELTS success.",
      previousScore: "7.0",
      improvement: "+2.0"
    },
    {
      name: "Maria Garcia",
      country: "Spain",
      score: "8.0",
      image: "👩‍🎓",
      review: "I was struggling with the reading section, but the practice materials and strategies taught here were game-changers. The AI band score prediction was incredibly accurate and helped me track my progress effectively.",
      previousScore: "6.0",
      improvement: "+2.0"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our students who achieved their dream IELTS scores and transformed their future with ExcelIELTS.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              {/* Header with Avatar and Score */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-2xl mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.country}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold text-lg">
                    {testimonial.score}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">IELTS Band</div>
                </div>
              </div>

              {/* Review */}
              <div className="mb-6">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Score Improvement */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Previous Score:</span>
                  <span className="font-semibold text-gray-800">{testimonial.previousScore}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-600">Improvement:</span>
                  <span className="font-bold text-green-600 bg-green-100 px-2 py-1 rounded">
                    {testimonial.improvement}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-gray-600 text-lg mb-8">
              Start your IELTS preparation journey today and achieve your dream score with our proven methodology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg shadow-lg">
                Start Free Trial
              </button>
              <button className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-lg hover:bg-primary-50 transition-colors font-semibold text-lg">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-70">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">4.9/5</div>
            <div className="text-sm text-gray-600">Student Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">10,000+</div>
            <div className="text-sm text-gray-600">Success Stories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">95%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">50+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;