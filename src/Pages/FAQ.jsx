import React, { useState } from 'react';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('account');
  const [openItems, setOpenItems] = useState({});

  const categories = [
    { id: 'account', name: 'Account', icon: '👤' },
    { id: 'orders', name: 'Orders', icon: '📦' },
    { id: 'shipping', name: 'Shipping', icon: '🚚' },
    { id: 'returns', name: 'Returns', icon: '↩️' },
    { id: 'payment', name: 'Payment', icon: '💳' },
    { id: 'deliveries', name: 'Deliveries', icon: '📮' }
  ];

  const faqs = {
    account: [
      {
        question: "How do I create an account?",
        answer: "You can create an account by clicking the 'Sign Up' button in the top navigation. You'll need to provide your email address, create a password, and fill in your basic information. Alternatively, you can create an account during checkout."
      },
      {
        question: "How do I reset my password?",
        answer: "Click on 'Forgot Password' on the sign-in page. Enter your email address, and we'll send you a link to reset your password. Make sure to check your spam folder if you don't receive the email."
      },
      {
        question: "Can I change my email address?",
        answer: "Yes, you can change your email address in your account settings. Go to your profile page and click on 'Edit Profile' to update your email address. You'll need to verify the new email address."
      },
      {
        question: "How do I delete my account?",
        answer: "To delete your account, go to your account settings and click on 'Delete Account'. Please note that this action is irreversible and will permanently remove all your data, including order history and saved information."
      }
    ],
    orders: [
      {
        question: "How can I track my order?",
        answer: "You can track your order by logging into your account and visiting the 'Orders' section. You'll find a tracking number that you can use to monitor your package's journey. We also send email updates with tracking information."
      },
      {
        question: "Can I cancel my order?",
        answer: "Orders can be cancelled within 1 hour of placement. After that, please contact our customer support team. If your order has already been shipped, you may need to return it instead of cancelling."
      },
      {
        question: "What if my order is wrong or damaged?",
        answer: "If you receive the wrong item or if your order arrives damaged, please contact us immediately. Take photos of the damage and we'll arrange a replacement or refund. You can also initiate a return through your account."
      },
      {
        question: "How long does it take to process my order?",
        answer: "Most orders are processed within 24 hours during business days. Orders placed on weekends or holidays may take longer. You'll receive an email confirmation once your order is processed and shipped."
      }
    ],
    shipping: [
      {
        question: "What shipping options do you offer?",
        answer: "We offer standard shipping (3-5 business days), express shipping (1-2 business days), and overnight shipping (next business day). Free standard shipping is available on orders over $50."
      },
      {
        question: "Do you ship internationally?",
        answer: "Yes, we ship to over 50 countries worldwide. International shipping takes 7-14 business days and may incur additional customs duties or taxes depending on your location."
      },
      {
        question: "How much does shipping cost?",
        answer: "Standard shipping is free on orders over $50. For orders under $50, standard shipping costs $5.99. Express shipping costs $9.99, and overnight shipping costs $19.99."
      },
      {
        question: "Can I change my shipping address after ordering?",
        answer: "You can change your shipping address within 1 hour of placing your order. After that, please contact our customer support team immediately. Once the order is shipped, address changes may not be possible."
      }
    ],
    returns: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for most items. Items must be unworn, unwashed, and in original packaging with tags attached. Some items like underwear, swimwear, and sale items may have different return policies."
      },
      {
        question: "How do I return an item?",
        answer: "You can initiate a return through your account dashboard or by contacting our customer support team. We'll provide you with a prepaid return label. Simply pack the item securely and drop it off at any authorized shipping location."
      },
      {
        question: "How long do refunds take?",
        answer: "Refunds are processed within 3-5 business days after we receive your return. It may take 5-10 business days for the refund to appear on your credit card statement, depending on your bank."
      },
      {
        question: "Do you offer exchanges?",
        answer: "Yes, we offer exchanges for different sizes or colors of the same item. You can request an exchange through your account or by contacting customer support. Exchanges are subject to availability."
      }
    ],
    payment: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay. We also offer buy now, pay later options through Klarna and Afterpay."
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use industry-standard SSL encryption to protect your payment information. We never store your full credit card details on our servers. All payments are processed through secure, PCI-compliant payment processors."
      },
      {
        question: "Can I use multiple payment methods?",
        answer: "Currently, we only accept one payment method per order. However, you can use gift cards or promo codes in combination with your primary payment method."
      },
      {
        question: "What if my payment is declined?",
        answer: "If your payment is declined, please check that your billing address matches your card's registered address. You can also try a different payment method or contact your bank to ensure the transaction is authorized."
      }
    ],
    deliveries: [
      {
        question: "Can I schedule a delivery time?",
        answer: "Yes, you can choose from available delivery time slots during checkout. We offer morning, afternoon, and evening delivery windows in most areas. You'll receive a notification when your delivery is scheduled."
      },
      {
        question: "What if I'm not home for delivery?",
        answer: "If you're not home, the delivery driver will leave a note with instructions for pickup. You can also authorize delivery to a neighbor or provide special delivery instructions in your order notes."
      },
      {
        question: "Do you require a signature?",
        answer: "Signature is required for orders over $200 or when requested. For other orders, the package will be left at your door unless you specify otherwise in your delivery instructions."
      },
      {
        question: "Can I track my delivery in real-time?",
        answer: "Yes, you can track your delivery in real-time through our tracking system. You'll receive SMS and email updates as your package makes its way to you, including when the driver is approaching."
      }
    ]
  };

  const toggleItem = (itemIndex) => {
    setOpenItems(prev => ({
      ...prev,
      [itemIndex]: !prev[itemIndex]
    }));
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to the most common questions about our products, services, and policies. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full border transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="mb-16">
          <div className="space-y-4">
            {faqs[activeCategory]?.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openItems[index] ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openItems[index] && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Popular Questions */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I contact customer support?</h3>
              <p className="text-gray-600">You can reach us through live chat, email at support@shop.co, or call us at 1-800-SHOP-CO. We're available 24/7 to help you.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What are your business hours?</h3>
              <p className="text-gray-600">Our customer support team is available 24/7 to assist you with any questions or concerns you may have.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Do you offer size guides?</h3>
              <p className="text-gray-600">Yes, we provide detailed size guides for all our products. You can find them on each product page or in our size guide section.</p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I save items for later?</h3>
              <p className="text-gray-600">Yes, you can add items to your wishlist by clicking the heart icon on any product. You can view your saved items in your account dashboard.</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Still Have Questions?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Can't find the answer you're looking for? Our customer support team is here to help 
            with any questions or concerns you may have.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Support
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ; 