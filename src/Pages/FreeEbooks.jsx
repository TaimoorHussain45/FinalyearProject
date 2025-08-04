import React from 'react';

const ebooks = [
  { title: 'Fashion Trends 2024', description: 'A comprehensive guide to the latest fashion trends.', url: '/ebooks/fashion-trends-2024.pdf' },
  { title: 'Sustainable Style', description: 'Learn how to build a sustainable wardrobe.', url: '/ebooks/sustainable-style.pdf' },
  { title: 'Ultimate Shopping Guide', description: 'Tips and tricks for smart online shopping.', url: '/ebooks/shopping-guide.pdf' },
];

const FreeEbooks = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-3xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Free eBooks</h1>
        <p className="text-xl text-gray-600">Download our exclusive eBooks to enhance your fashion knowledge and shopping experience.</p>
      </div>
      <div className="grid gap-8">
        {ebooks.map((ebook, idx) => (
          <div key={idx} className="bg-gray-50 rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{ebook.title}</h2>
              <p className="text-gray-600 mb-2">{ebook.description}</p>
            </div>
            <a href={ebook.url} download className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 mt-4 md:mt-0">Download</a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default FreeEbooks; 