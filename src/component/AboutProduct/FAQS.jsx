import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FAQS = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all items in their original condition. Items must be unworn, unwashed, and with all original tags attached. Return shipping is free for orders over $50."
    },
    {
      id: 2,
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. Express shipping (1-2 business days) is available for an additional fee. International shipping typically takes 7-14 business days depending on the destination."
    },
    {
      id: 3,
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by location. You can check shipping costs and estimated delivery times during checkout."
    },
    {
      id: 4,
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account and visiting the 'My Orders' section."
    },
    {
      id: 5,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely."
    },
    {
      id: 6,
      question: "Are your products authentic?",
      answer: "Yes, all our products are 100% authentic. We source directly from authorized manufacturers and distributors. We never sell counterfeit or replica items."
    },
    {
      id: 7,
      question: "How do I know what size to order?",
      answer: "We provide detailed size charts for each product. You can find the size guide on each product page. If you're between sizes, we recommend sizing up for a more comfortable fit."
    },
    {
      id: 8,
      question: "Do you offer gift wrapping?",
      answer: "Yes, gift wrapping is available for an additional $5. You can select this option during checkout. Gift-wrapped items come with a personalized message card."
    },
    {
      id: 9,
      question: "Can I cancel or modify my order?",
      answer: "Orders can be cancelled or modified within 2 hours of placement. After that, the order will be processed and shipped. Please contact our customer service team immediately if you need to make changes."
    },
    {
      id: 10,
      question: "What if my item arrives damaged?",
      answer: "If your item arrives damaged, please take photos and contact us within 48 hours of delivery. We'll arrange a replacement or refund at no additional cost to you."
    },
    {
      id: 11,
      question: "Do you have a loyalty program?",
      answer: "Yes! Join our VIP program to earn points on every purchase. Points can be redeemed for discounts on future orders. You'll also get early access to sales and exclusive offers."
    },
    {
      id: 12,
      question: "How do I contact customer service?",
      answer: "You can reach our customer service team via email at support@shop.co, phone at 1-800-SHOP-NOW, or live chat on our website. We're available Monday-Friday, 9 AM-6 PM EST."
    }
  ];

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-600">
          Find answers to common questions about our products and services
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors flex justify-between items-center"
              onClick={() => toggleFaq(faq.id)}
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              {openFaq === faq.id ? (
                <FaChevronUp className="text-gray-500" />
              ) : (
                <FaChevronDown className="text-gray-500" />
              )}
            </button>
            
            {openFaq === faq.id && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-4">
          Still have questions? We're here to help!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
            Contact Support
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Live Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQS;
