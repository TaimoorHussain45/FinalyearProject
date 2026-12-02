import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-20 text-gray-900 dark:text-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">About SHOP.CO</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We're passionate about bringing you the latest fashion trends with quality that lasts. SHOP.CO is a student-driven project dedicated to making online shopping easy, secure, and enjoyable for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Founded in 2020, SHOP.CO started as a final year university project with a simple mission: to provide high-quality, stylish clothing that makes everyone feel confident and comfortable. What began as a small local boutique has grown into a trusted online destination for fashion-forward individuals who value both style and substance. Our team is made up of passionate students and young professionals who believe in the power of technology to transform the shopping experience.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We believe that great fashion should be accessible to everyone. Our mission is to curate collections that blend contemporary trends with timeless classics, ensuring that every piece in your wardrobe serves you well for years to come. As a student project, we are also committed to learning, growing, and continuously improving our platform based on your feedback.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-16 border border-transparent dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Quality</h3>
              <p className="text-gray-600 dark:text-gray-400">We never compromise on quality, ensuring every piece meets our high standards.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Sustainability</h3>
              <p className="text-gray-600 dark:text-gray-400">Committed to eco-friendly practices and responsible fashion production.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Customer First</h3>
              <p className="text-gray-600 dark:text-gray-400">Your satisfaction is our priority, with exceptional service at every step. Our support team is always ready to help you with any questions or concerns.</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 mb-16 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">Owners</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <div className="flex flex-col items-center">
              <img src="/Images/Taimoor.jpg" alt="Taimoor Hussain" className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-200 dark:border-blue-800" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Taimoor Hussain</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">Founder & Lead Developer</p>
            </div>
            <div className="flex flex-col items-center">
              <img src="/Images/Mubeel ul hassan.png.jpg" alt="Mubeel ul Hassan" className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-green-200 dark:border-green-800" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Mubeel ul Hassan</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">Co-Founder & Project Manager</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 mb-16 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">Meet the Team</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <div className="flex flex-col items-center">
              <img src="/Images/Usama.jpg" alt="Usama" className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-purple-200 dark:border-purple-800" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Usama</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center">IT Manager</p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto text-center">
            SHOP.CO is powered by a group of dedicated students and mentors who are passionate about technology, design, and customer experience. We work together to bring you a seamless and enjoyable shopping journey.
          </p>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Join Our Community</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Be part of our growing community of fashion enthusiasts. Follow us on social media for the latest trends, styling tips, and exclusive offers. If you have any feedback or suggestions, please reach out to us—we'd love to hear from you!
          </p>
          <div className="flex justify-center space-x-4">
            <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Follow Us
            </a>
            <a href="/contact" className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
