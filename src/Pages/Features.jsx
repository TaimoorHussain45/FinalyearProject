import React from 'react';

const Features = () => {
  const features = [
    {
      title: "Premium Quality Materials",
      description: "All our products are crafted from the finest materials, ensuring durability and comfort that lasts.",
      icon: "🌟",
      category: "Quality"
    },
    {
      title: "Sustainable Fashion",
      description: "Eco-friendly production processes and materials that respect our planet.",
      icon: "🌱",
      category: "Sustainability"
    },
    {
      title: "Fast & Free Shipping",
      description: "Free shipping on orders over $50 with delivery within 2-3 business days.",
      icon: "🚚",
      category: "Service"
    },
    {
      title: "Easy Returns",
      description: "30-day hassle-free returns with full refunds and free return shipping.",
      icon: "↩️",
      category: "Service"
    },
    {
      title: "Size Guide & Fit",
      description: "Comprehensive size guides and fit recommendations for the perfect match.",
      icon: "📏",
      category: "Shopping"
    },
    {
      title: "24/7 Customer Support",
      description: "Round-the-clock customer service to help with any questions or concerns.",
      icon: "💬",
      category: "Support"
    },
    {
      title: "Secure Payment",
      description: "Multiple secure payment options with SSL encryption for your safety.",
      icon: "🔒",
      category: "Security"
    },
    {
      title: "Loyalty Program",
      description: "Earn points with every purchase and unlock exclusive rewards and discounts.",
      icon: "🎁",
      category: "Rewards"
    }
  ];

  const categories = ["All", "Quality", "Sustainability", "Service", "Shopping", "Support", "Security", "Rewards"];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Features</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes SHOP.CO the preferred choice for fashion enthusiasts worldwide. 
            We've built our platform with you in mind, ensuring every feature enhances your shopping experience.
          </p>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <div className="mt-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  {feature.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose SHOP.CO?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                <p className="text-gray-600">Quick and efficient service from browsing to delivery</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Trusted Quality</h3>
                <p className="text-gray-600">Verified quality standards across all products</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Love</h3>
                <p className="text-gray-600">Over 100,000 satisfied customers worldwide</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Ready to Experience Our Features?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Start shopping today and discover why millions of customers choose SHOP.CO for their fashion needs.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Start Shopping
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features; 