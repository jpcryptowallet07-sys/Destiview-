import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
          <h1 className="text-4xl font-heading font-bold mb-8" style={{ color: '#2a805d' }}>
            Privacy Policy
          </h1>
          
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6 text-gray-700">
            <section>
              <p className="mb-4">
                At Destiview, we are committed to protecting your privacy and ensuring the security of your 
                personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard 
                your data when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                1. Information We Collect
              </h2>
              <p className="mb-3">
                <strong>Personal Information:</strong> We collect information that you voluntarily provide to us, including:
              </p>
              <ul className="list-disc ml-6 mb-3 space-y-1">
                <li>Name, email address, phone number, and physical address</li>
                <li>Passport details, date of birth, and nationality (for visa services)</li>
                <li>Payment information (processed securely through third-party payment processors)</li>
                <li>Travel preferences and special requirements</li>
              </ul>
              <p className="mb-3">
                <strong>Automatically Collected Information:</strong> When you visit our website, we may automatically collect:
              </p>
              <ul className="list-disc ml-6 space-y-1">
                <li>IP address and browser type</li>
                <li>Device information and operating system</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referral source and clickstream data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                2. How We Use Your Information
              </h2>
              <p className="mb-3">We use the information we collect for the following purposes:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li>Processing and confirming your travel bookings</li>
                <li>Communicating with you about your bookings and inquiries</li>
                <li>Providing customer support and assistance</li>
                <li>Processing payments and preventing fraud</li>
                <li>Sending promotional emails and newsletters (with your consent)</li>
                <li>Improving our website, services, and user experience</li>
                <li>Complying with legal obligations and protecting our rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                3. Sharing Your Information
              </h2>
              <p className="mb-3">
                We may share your personal information with third parties in the following circumstances:
              </p>
              <ul className="list-disc ml-6 space-y-1">
                <li><strong>Service Providers:</strong> Airlines, hotels, tour operators, and other travel service providers necessary to fulfill your booking</li>
                <li><strong>Payment Processors:</strong> Secure third-party payment gateways to process transactions</li>
                <li><strong>Government Authorities:</strong> When required for visa processing or legal compliance</li>
                <li><strong>Business Partners:</strong> Marketing partners (only with your explicit consent)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our legal rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                4. Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. However, no method 
                of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                5. Cookies and Tracking Technologies
              </h2>
              <p className="mb-3">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience. 
                Cookies are small files stored on your device that help us:
              </p>
              <ul className="list-disc ml-6 space-y-1">
                <li>Remember your preferences and settings</li>
                <li>Understand how you use our website</li>
                <li>Improve website functionality and performance</li>
                <li>Deliver relevant advertisements</li>
              </ul>
              <p className="mt-3">
                You can control cookie settings through your browser preferences. Disabling cookies may affect 
                some website functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                6. Your Rights
              </h2>
              <p className="mb-3">You have the following rights regarding your personal information:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data (subject to legal obligations)</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
              </ul>
              <p className="mt-3">
                To exercise these rights, please contact us using the information provided below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                7. Data Retention
              </h2>
              <p>
                We retain your personal information only for as long as necessary to fulfill the purposes outlined 
                in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements. 
                Booking records are typically retained for 7 years as required by Indian tax and accounting laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                8. Third-Party Links
              </h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy 
                practices or content of these external sites. We encourage you to review the privacy policies 
                of any third-party sites you visit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                9. Children's Privacy
              </h2>
              <p>
                Our services are not directed to individuals under the age of 18. We do not knowingly collect 
                personal information from minors. If we become aware that we have collected data from a minor 
                without parental consent, we will take steps to delete that information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                10. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal 
                requirements. We will notify you of any material changes by posting the updated policy on our 
                website with a new "Last Updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                11. Contact Us
              </h2>
              <p className="mb-3">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data 
                practices, please contact us through our Contact page.
              </p>
            </section>

            <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600">
              <p>Last Updated: January 2026</p>
              <p className="mt-2">
                By using Destiview's services, you acknowledge that you have read and understood this Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
