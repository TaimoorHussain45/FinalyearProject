import React from 'react';

const articles = [
  { title: 'How to Choose the Right Outfit', summary: 'Tips for selecting the perfect outfit for any occasion.', url: '#' },
  { title: 'Sustainable Fashion on a Budget', summary: 'How to shop sustainably without breaking the bank.', url: '#' },
  { title: 'Top 10 Must-Have Accessories', summary: 'A list of essential accessories for your wardrobe.', url: '#' },
];

const Blog = () => (
  <div className="min-h-screen bg-white py-20">
    <div className="max-w-3xl mx-auto px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">How to - Blog</h1>
        <p className="text-xl text-gray-600">Read our latest articles for tips, guides, and inspiration.</p>
      </div>
      <div className="grid gap-8">
        {articles.map((article, idx) => (
          <div key={idx} className="bg-gray-50 rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{article.title}</h2>
              <p className="text-gray-600 mb-2">{article.summary}</p>
            </div>
            <a href={article.url} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 mt-4 md:mt-0">Read More</a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Blog; 