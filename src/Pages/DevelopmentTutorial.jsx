import React from 'react';

const tutorials = [
  { title: 'Getting Started with SHOP.CO', description: 'Learn how to set up and use the SHOP.CO platform.', url: '#' },
  { title: 'Building a Product Page', description: 'Step-by-step guide to creating a product page.', url: '#' },
  { title: 'Integrating Payment Gateways', description: 'How to add and configure payment options.', url: '#' },
];

const DevelopmentTutorial = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-3xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Development Tutorials</h1>
        <p className="text-xl text-gray-600">Explore our tutorials to learn more about developing with SHOP.CO.</p>
      </div>
      <div className="grid gap-8">
        {tutorials.map((tutorial, idx) => (
          <div key={idx} className="bg-gray-50 rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{tutorial.title}</h2>
              <p className="text-gray-600 mb-2">{tutorial.description}</p>
            </div>
            <a href={tutorial.url} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 mt-4 md:mt-0">Read Tutorial</a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default DevelopmentTutorial; 