import React from 'react';

const DeliveryDetails = () => {
  const shippingOptions = [
    {
      name: "Standard Shipping",
      price: "Free",
      time: "3-5 business days",
      description: "Free on orders over $50",
      icon: "📦"
    },
    {
      name: "Express Shipping",
      price: "$9.99",
      time: "1-2 business days",
      description: "Fast delivery for urgent orders",
      icon: "🚀"
    },
    {
      name: "Overnight Shipping",
      price: "$19.99",
      time: "Next business day",
      description: "Guaranteed next-day delivery",
      icon: "⚡"
    },
    {
      name: "International Shipping",
      price: "From $15.99",
      time: "7-14 business days",
      description: "Available to 50+ countries",
      icon: "🌍"
    }
  ];

  const deliveryFeatures = [
    {
      title: "Real-time Tracking",
      description: "Track your package from warehouse to doorstep",
      icon: "📍"
    },
    {
      title: "Delivery Notifications",
      description: "Get SMS and email updates on your delivery status",
      icon: "📱"
    },
    {
      title: "Flexible Delivery",
      description: "Choose delivery time slots that work for you",
      icon: "⏰"
    },
    {
      title: "Secure Delivery",
      description: "Signature required for high-value orders",
      icon: "🔒"
    }
  ];

  const countries = [
    "United States", "Canada", "United Kingdom", "Germany", "France", 
    "Australia", "Japan", "South Korea", "Singapore", "India", "Brazil", 
    "Mexico", "Spain", "Italy", "Netherlands", "Sweden", "Norway", 
    "Denmark", "Finland", "Switzerland", "Austria", "Belgium", "Ireland", 
    "New Zealand", "South Africa", "UAE", "Saudi Arabia", "Israel", 
    "Turkey", "Poland", "Czech Republic", "Hungary", "Romania", "Bulgaria", 
    "Croatia", "Slovenia", "Slovakia", "Estonia", "Latvia", "Lithuania", 
    "Luxembourg", "Malta", "Cyprus", "Greece", "Portugal", "Iceland", 
    "Liechtenstein", "Monaco", "Andorra", "San Marino", "Vatican City"
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Delivery Details</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fast, reliable, and secure delivery to your doorstep. Learn about our shipping 
            options, delivery times, and tracking capabilities.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shipping Options</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingOptions.map((option, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{option.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{option.name}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-2">{option.price}</div>
                <div className="text-sm text-gray-600 mb-2">{option.time}</div>
                <p className="text-gray-600 text-sm">{option.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Delivery Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryFeatures.map((feature, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 text-center">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Process */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How Delivery Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Placed</h3>
              <p className="text-gray-600">Your order is confirmed and processed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Prepared</h3>
              <p className="text-gray-600">Items are picked, packed, and labeled</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Shipped</h3>
              <p className="text-gray-600">Package is handed to our delivery partner</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivered</h3>
              <p className="text-gray-600">Package arrives at your doorstep</p>
            </div>
          </div>
        </div>

        {/* Delivery Zones */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Delivery Zones</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Domestic Delivery</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Free standard shipping on orders over $50</li>
                <li>• 3-5 business days delivery time</li>
                <li>• Real-time tracking available</li>
                <li>• Delivery notifications via email/SMS</li>
                <li>• Signature required for orders over $200</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">International Delivery</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Available to 50+ countries worldwide</li>
                <li>• 7-14 business days delivery time</li>
                <li>• Customs duties may apply</li>
                <li>• International tracking included</li>
                <li>• Secure packaging for long-distance travel</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Countries List */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Countries We Ship To</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {countries.map((country, index) => (
                <div key={index} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {country}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery Tips */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Delivery Tips</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">📱 Keep Your Phone Handy</h3>
              <p className="text-gray-600">Delivery drivers may call to confirm delivery details or location.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">🏠 Provide Clear Address</h3>
              <p className="text-gray-600">Include apartment numbers, building codes, and any special instructions.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">📦 Check Package Condition</h3>
              <p className="text-gray-600">Inspect your package upon delivery and report any damage immediately.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">⏰ Be Available</h3>
              <p className="text-gray-600">Try to be available during the estimated delivery window.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">🔍 Track Your Order</h3>
              <p className="text-gray-600">Use our tracking system to monitor your package's journey.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">📞 Contact Support</h3>
              <p className="text-gray-600">Reach out if you have any delivery concerns or questions.</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Questions About Delivery?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our delivery team is here to help with any questions about shipping, tracking, 
            or delivery options.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Support
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Track Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDetails; 