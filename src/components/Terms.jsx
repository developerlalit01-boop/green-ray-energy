import React, { useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Terms = () => {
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
          <h1 className="text-4xl font-black mb-8">Terms & Conditions</h1>
          <p className="text-slate-400 mb-10 italic">Last Updated: April 22, 2026</p>

          <div className="space-y-10 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">1. Acceptance of Terms</h2>
              <p>By accessing or using the Green Ray Energy website, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">2. Solar Quotes & Assessments</h2>
              <p>All quotes provided through our website are indicative. A final binding quote will only be issued after a physical site survey by our technical experts. We reserve the right to modify quotes based on actual site conditions.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">3. Government Subsidies</h2>
              <p>Government subsidies are subject to the policies of the central and state governments. Green Ray Energy facilitates the process but does not guarantee the approval or disbursement of subsidies, as these are handled by government agencies.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">4. Intellectual Property</h2>
              <p>The content, logo, and designs on this website are the property of Green Ray Energy Pvt Ltd. Unauthorized use of our intellectual property is strictly prohibited.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">5. Limitation of Liability</h2>
              <p>Green Ray Energy shall not be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use our services or website.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary mb-4">6. Governing Law</h2>
              <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in New Delhi.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
