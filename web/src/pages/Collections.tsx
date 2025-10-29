import React from 'react';

const Collections: React.FC = () => {
  const collections = [
    {
      name: 'Street Essentials',
      description: 'Core pieces for everyday streetwear',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      name: 'Urban Classics',
      description: 'Timeless designs with modern appeal',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    },
    {
      name: 'Premium Line',
      description: 'Exclusive pieces for the discerning individual',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Collections
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our curated collections, each designed with a specific vision and lifestyle in mind
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {collection.name}
                </h3>
                <p className="text-gray-200 mb-4">
                  {collection.description}
                </p>
                <button className="bg-white text-black font-semibold py-2 px-6 rounded-full hover:bg-gray-100 transition-colors duration-200">
                  Explore Collection
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="mt-20 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              More Collections Coming Soon
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We're constantly working on new collections and collaborations. 
              Stay tuned for exciting drops throughout the year.
            </p>
            <button className="bg-liken-accent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200">
              Get Notified
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
