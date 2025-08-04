import React from 'react';

const Works = () => {
  const projects = [
    {
      title: "E-commerce Platform Redesign",
      description: "Complete overhaul of our online shopping experience with improved UX/UI design.",
      image: "🛒",
      category: "Web Development",
      year: "2023",
      status: "Completed"
    },
    {
      title: "Mobile App Launch",
      description: "Native mobile application for iOS and Android with seamless shopping experience.",
      image: "📱",
      category: "Mobile Development",
      year: "2023",
      status: "Completed"
    },
    {
      title: "AI-Powered Recommendations",
      description: "Machine learning system that provides personalized product recommendations.",
      image: "🤖",
      category: "AI/ML",
      year: "2023",
      status: "In Progress"
    },
    {
      title: "Sustainability Initiative",
      description: "Implementation of eco-friendly packaging and carbon-neutral shipping options.",
      image: "🌱",
      category: "Sustainability",
      year: "2023",
      status: "Completed"
    },
    {
      title: "Global Expansion",
      description: "Expanded operations to 15 new countries with localized content and payment methods.",
      image: "🌍",
      category: "Business",
      year: "2022",
      status: "Completed"
    },
    {
      title: "Customer Support AI",
      description: "Chatbot system with 24/7 customer support and intelligent query resolution.",
      image: "💬",
      category: "AI/ML",
      year: "2022",
      status: "Completed"
    }
  ];

  const stats = [
    { number: "1M+", label: "Happy Customers" },
    { number: "50+", label: "Countries Served" },
    { number: "100K+", label: "Products Delivered" },
    { number: "99.9%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Works</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful projects and initiatives that have shaped 
            SHOP.CO into the leading fashion platform it is today.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{project.image}</div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{project.category}</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  project.status === 'Completed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
              <div className="text-sm text-gray-500">{project.year}</div>
            </div>
          ))}
        </div>

        {/* Timeline Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Journey</h2>
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">2023 - Digital Transformation</h3>
                <p className="text-gray-600">Launched new e-commerce platform and mobile app, revolutionizing the shopping experience.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">2022 - Global Expansion</h3>
                <p className="text-gray-600">Expanded to 15 new countries and implemented AI-powered customer support.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">2021 - Sustainability Focus</h3>
                <p className="text-gray-600">Introduced eco-friendly initiatives and sustainable fashion practices.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">2020 - Company Founded</h3>
                <p className="text-gray-600">SHOP.CO was established with a vision to democratize fashion.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Awards Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Awards & Recognition</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Best E-commerce Platform 2023</h3>
              <p className="text-gray-600">Digital Commerce Awards</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sustainability Champion 2023</h3>
              <p className="text-gray-600">Green Business Awards</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Choice Award 2023</h3>
              <p className="text-gray-600">Consumer Reports</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Interested in Working With Us?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals to join our team and help us 
            continue building amazing experiences for our customers.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              View Open Positions
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works; 