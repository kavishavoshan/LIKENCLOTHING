import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About LIKEN
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            More than clothing. It's identity, expression, and confidence.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At LIKEN, we believe that fashion is a powerful form of self-expression. 
                Our mission is to create clothing that empowers individuals to showcase 
                their unique identity and confidence.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every piece in our collection is thoughtfully designed with attention to 
                detail, quality materials, and contemporary style that speaks to the 
                modern individual.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg h-80 flex items-center justify-center">
              <span className="text-gray-400 text-lg">Mission Image Placeholder</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gray-100 rounded-lg h-80 flex items-center justify-center order-2 md:order-1">
              <span className="text-gray-400 text-lg">Values Image Placeholder</span>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Values
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-liken-accent mr-3 mt-1">•</span>
                  <span><strong>Authenticity:</strong> We stay true to our vision and values in everything we do.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-liken-accent mr-3 mt-1">•</span>
                  <span><strong>Quality:</strong> Every piece is crafted with premium materials and attention to detail.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-liken-accent mr-3 mt-1">•</span>
                  <span><strong>Innovation:</strong> We continuously push boundaries in design and sustainability.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-liken-accent mr-3 mt-1">•</span>
                  <span><strong>Community:</strong> We build connections and celebrate individuality.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center bg-gray-50 rounded-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Join Our Journey
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Be part of a community that celebrates individuality, creativity, and self-expression. 
              Follow our journey as we continue to redefine streetwear.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-liken-accent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200">
                Shop Now
              </button>
              <button className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-8 rounded-full transition-colors duration-200">
                Follow Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
