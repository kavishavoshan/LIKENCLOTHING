import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  // Sample product data
  const featuredProducts = [
    {
      id: '1',
      name: 'Classic Street Hoodie',
      price: '$89.99',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      category: 'Hoodies'
    },
    {
      id: '2',
      name: 'Urban T-Shirt',
      price: '$39.99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      category: 'T-Shirts'
    },
    {
      id: '3',
      name: 'Streetwear Pants',
      price: '$79.99',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      category: 'Pants'
    },
    {
      id: '4',
      name: 'Vintage Denim Jacket',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      category: 'Jackets'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-liken-accent/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-liken-purple/5 rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-liken-accent/10 to-liken-purple/10 text-liken-accent text-sm font-bold px-4 py-2 rounded-full">
                FEATURED COLLECTION
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 animate-fade-in-up">
              Featured Products
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-liken-accent to-liken-purple mx-auto mb-8 animate-scale-in"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delayed">
              Discover our latest collection of premium streetwear designed for the modern individual who dares to define themselves
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                />
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12 animate-fade-in-up-delayed-2">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-liken-accent border-2 border-liken-accent rounded-full hover:bg-liken-accent hover:text-white transition-all duration-300 transform hover:scale-105">
              <span className="relative z-10">View All Products</span>
              <div className="absolute inset-0 bg-liken-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></div>
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Brand Story Banner */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-liken-accent/20 to-liken-purple/20 text-liken-accent text-sm font-bold px-6 py-3 rounded-full border border-liken-accent/30">
                OUR PHILOSOPHY
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Our Story
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-liken-accent to-liken-purple mx-auto mb-12 animate-scale-in"></div>
          </div>
          
          <div className="animate-fade-in-up-delayed">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 max-w-4xl mx-auto">
              LIKEN is more than clothing. It's identity, expression, and confidence.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto mb-12">
              We believe that what you wear should reflect who you are and who you aspire to be. 
              Every piece in our collection is designed with intention, crafted with care, 
              and made for those who dare to define themselves.
            </p>
          </div>

          <div className="animate-fade-in-up-delayed-2">
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-liken-accent to-red-600 rounded-full hover:shadow-2xl hover:shadow-liken-accent/25 transition-all duration-300 transform hover:scale-105">
                <span className="relative z-10">Explore Our Vision</span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-liken-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </button>
              <button className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-full hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Watch Our Story
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m-6-8h8a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-20 h-20 bg-liken-accent/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-liken-purple/10 rounded-full blur-2xl animate-float-delayed"></div>
      </section>
    </div>
  );
};

export default Home;
