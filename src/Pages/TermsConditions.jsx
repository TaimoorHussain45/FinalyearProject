import React from 'react';

const TermsConditions = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using SHOP.CO's website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.`
    },
    {
      title: "2. Use License",
      content: `Permission is granted to temporarily download one copy of the materials (information or software) on SHOP.CO's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose or for any public display; attempt to reverse engineer any software contained on SHOP.CO's website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or "mirror" the materials on any other server.`
    },
    {
      title: "3. Disclaimer",
      content: `The materials on SHOP.CO's website are provided on an 'as is' basis. SHOP.CO makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.`
    },
    {
      title: "4. Limitations",
      content: `In no event shall SHOP.CO or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SHOP.CO's website, even if SHOP.CO or a SHOP.CO authorized representative has been notified orally or in writing of the possibility of such damage.`
    },
    {
      title: "5. Accuracy of Materials",
      content: `The materials appearing on SHOP.CO's website could include technical, typographical, or photographic errors. SHOP.CO does not warrant that any of the materials on its website are accurate, complete or current. SHOP.CO may make changes to the materials contained on its website at any time without notice.`
    },
    {
      title: "6. Links",
      content: `SHOP.CO has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by SHOP.CO of the site. Use of any such linked website is at the user's own risk.`
    },
    {
      title: "7. Modifications",
      content: `SHOP.CO may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms and Conditions of Use.`
    },
    {
      title: "8. Governing Law",
      content: `These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.`
    },
    {
      title: "9. Privacy Policy",
      content: `Your privacy is important to us. It is SHOP.CO's policy to respect your privacy regarding any information we may collect while operating our website. Accordingly, we have developed this privacy policy in order for you to understand how we collect, use, communicate, disclose and otherwise make use of personal information.`
    },
    {
      title: "10. Contact Information",
      content: `If you have any questions about these Terms and Conditions, please contact us at legal@shop.co or call us at 1-800-SHOP-CO.`
    }
  ];

  const keyPoints = [
    "By using our website, you agree to these terms",
    "We provide services on an 'as is' basis",
    "We may modify these terms at any time",
    "Your privacy is protected under our policy",
    "Contact us for any questions or concerns"
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms & Conditions</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms and conditions carefully before using our website and services. 
            These terms govern your use of SHOP.CO and all related services.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>

        {/* Key Points */}
        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Points</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {keyPoints.map((point, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Information</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">User Responsibilities</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Provide accurate information when creating an account</li>
                <li>• Maintain the security of your account credentials</li>
                <li>• Comply with all applicable laws and regulations</li>
                <li>• Report any security concerns immediately</li>
                <li>• Use our services for lawful purposes only</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Commitments</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Protect your personal information</li>
                <li>• Provide secure payment processing</li>
                <li>• Maintain website availability</li>
                <li>• Respond to customer inquiries promptly</li>
                <li>• Continuously improve our services</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Notices */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Legal Notices</h2>
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Copyright Notice</h3>
              <p className="text-gray-600">
                All content on this website, including text, graphics, logos, images, and software, 
                is the property of SHOP.CO and is protected by copyright laws. Unauthorized use of 
                any content may violate copyright, trademark, and other applicable laws.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Trademark Notice</h3>
              <p className="text-gray-600">
                SHOP.CO and related trademarks are registered trademarks of SHOP.CO. All other 
                trademarks, service marks, and trade names used on this website are the property 
                of their respective owners.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Dispute Resolution</h3>
              <p className="text-gray-600">
                Any disputes arising from these terms or your use of our services will be resolved 
                through binding arbitration in accordance with the rules of the American Arbitration 
                Association. You agree to waive any right to a jury trial or class action lawsuit.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Questions About These Terms?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            If you have any questions about these Terms and Conditions or need clarification on 
            any section, please don't hesitate to contact our legal team.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Legal Team
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions; 