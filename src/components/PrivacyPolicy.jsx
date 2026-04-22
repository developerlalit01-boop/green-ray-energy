import React, { useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-bold mb-10 hover:gap-4 transition-all">
          <ChevronLeft size={20} /> Back to Home
        </Link>
        
        <div className="bg-white p-10 lg:p-16 rounded-[40px] shadow-premium border border-slate-200">
          <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>
          <p className="text-slate-400 mb-10 italic">Last Updated: April 22, 2026</p>

          <div className="space-y-10 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">1. Information We Collect</h2>
              <p>We collect information you provide directly to us when you request a quote, fill out a contact form, or communicate with us. This may include your name, email address, phone number, and details about your property for solar assessment.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">2. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>To provide, maintain, and improve our services.</li>
                <li>To process your requests for solar assessments and quotes.</li>
                <li>To communicate with you about products, services, and updates.</li>
                <li>To comply with legal obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">3. Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect the security of your personal information. However, please note that no method of transmission over the Internet is 100% secure.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">4. Sharing of Information</h2>
              <p>We do not share your personal information with third parties except as necessary to provide our services (e.g., with certified installation partners) or as required by law.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">5. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal information. Please contact us at info@greenrayenergy.in for any such requests.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
