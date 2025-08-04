import React from 'react';

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "Information We Collect",
      content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include your name, email address, shipping address, phone number, and payment information. We also collect information about your use of our website, including your browsing history, search queries, and interactions with our content.`
    },
    {
      title: "How We Use Your Information",
      content: `We use the information we collect to process your orders, communicate with you about your account and purchases, provide customer support, improve our website and services, send you marketing communications (with your consent), and comply with legal obligations.`
    },
    {
      title: "Information Sharing",
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with service providers who assist us in operating our website and providing services, as required by law, or to protect our rights and safety.`
    },
    {
      title: "Data Security",
      content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`
    },
    {
      title: "Cookies and Tracking",
      content: `We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors are coming from. You can control cookie settings through your browser preferences.`
    },
    {
      title: "Your Rights",
      content: `You have the right to access, update, or delete your personal information. You can also opt out of marketing communications, request data portability, and lodge complaints with supervisory authorities. Contact us to exercise these rights.`
    },
    {
      title: "Children's Privacy",
      content: `Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.`
    },
    {
      title: "International Transfers",
      content: `Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with this privacy policy and applicable data protection laws.`
    },
    {
      title: "Changes to This Policy",
      content: `We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date. Your continued use of our website after such changes constitutes acceptance of the updated policy.`
    },
    {
      title: "Contact Us",
      content: `If you have any questions about this privacy policy or our data practices, please contact us at privacy@shop.co or call us at 1-800-SHOP-CO.`
    }
  ];

  const dataTypes = [
    {
      category: "Personal Information",
      examples: ["Name", "Email address", "Phone number", "Shipping address", "Billing address"]
    },
    {
      category: "Account Information",
      examples: ["Username", "Password", "Profile preferences", "Order history", "Wishlist items"]
    },
    {
      category: "Payment Information",
      examples: ["Credit card details", "Billing information", "Payment history", "Transaction records"]
    },
    {
      category: "Usage Data",
      examples: ["Browsing history", "Search queries", "Page views", "Click patterns", "Device information"]
    }
  ];

  const yourRights = [
    {
      right: "Access",
      description: "Request a copy of your personal data"
    },
    {
      right: "Rectification",
      description: "Correct inaccurate or incomplete data"
    },
    {
      right: "Erasure",
      description: "Request deletion of your personal data"
    },
    {
      right: "Portability",
      description: "Receive your data in a portable format"
    },
    {
      right: "Objection",
      description: "Object to processing of your data"
    },
    {
      right: "Restriction",
      description: "Limit how we process your data"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect 
            your personal information when you use our website and services.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>

        {/* Data We Collect */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Data We Collect</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dataTypes.map((type, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{type.category}</h3>
                <ul className="space-y-1">
                  {type.examples.map((example, idx) => (
                    <li key={idx} className="text-gray-600 text-sm">• {example}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Your Privacy Rights</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yourRights.map((right, index) => (
              <div key={index} className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{right.right}</h3>
                <p className="text-gray-600 text-sm">{right.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Data Protection */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Data Protection</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Security Measures</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• SSL encryption for all data transmission</li>
                <li>• Secure servers with firewalls</li>
                <li>• Regular security audits and updates</li>
                <li>• Limited access to personal data</li>
                <li>• Employee training on data protection</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Data Retention</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Account data: Until account deletion</li>
                <li>• Order information: 7 years for tax purposes</li>
                <li>• Marketing data: Until consent withdrawal</li>
                <li>• Analytics data: 2 years maximum</li>
                <li>• Support communications: 3 years</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Third-Party Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Third-Party Services</h2>
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment Processors</h3>
              <p className="text-gray-600 mb-3">
                We use secure third-party payment processors (Stripe, PayPal) to handle your payment information. 
                These services have their own privacy policies and security measures.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">Stripe</span>
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">PayPal</span>
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">Apple Pay</span>
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">Google Pay</span>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Analytics and Marketing</h3>
              <p className="text-gray-600 mb-3">
                We use analytics services to understand website usage and improve our services. 
                These services may use cookies and similar technologies.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">Google Analytics</span>
                <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">Facebook Pixel</span>
                <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">Hotjar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Questions About Privacy?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            If you have any questions about our privacy policy or how we handle your data, 
            please contact our privacy team. We're here to help protect your privacy.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Privacy Team
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Request Data Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 