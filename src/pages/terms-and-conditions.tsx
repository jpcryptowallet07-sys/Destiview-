import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl">
          <h1 className="text-4xl font-heading font-bold mb-8" style={{ color: '#2a805d' }}>
            Terms & Conditions
          </h1>
          
          <div className="bg-white rounded-lg shadow-sm p-8 space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using Destiview's website and services, you agree to be bound by these Terms and Conditions. 
                If you do not agree with any part of these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                2. Booking and Payment
              </h2>
              <p className="mb-3">
                <strong>Booking Confirmation:</strong> All bookings are subject to availability and confirmation. 
                A booking is confirmed only after receipt of the required deposit or full payment.
              </p>
              <p className="mb-3">
                <strong>Payment Terms:</strong> Payment schedules vary by package. Deposits are typically required 
                at the time of booking, with the balance due as specified in your booking confirmation.
              </p>
              <p>
                <strong>Payment Methods:</strong> We accept payments via bank transfer,
                and other methods as specified during booking.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                3. Cancellation and Refunds
              </h2>
              <p className="mb-3">
                <strong>Cancellation by Client:</strong> Cancellations must be made in writing. 
                Cancellation charges apply as follows:
              </p>
              <ul className="list-disc ml-6 mb-3 space-y-1">
                <li>More than 30 days before departure: 25% of total package cost</li>
                <li>15-30 days before departure: 50% of total package cost</li>
                <li>7-14 days before departure: 75% of total package cost</li>
                <li>Less than 7 days before departure: 100% of total package cost (no refund)</li>
              </ul>
              <p>
                <strong>Cancellation by Destiview:</strong> We reserve the right to cancel any booking due to 
                unforeseen circumstances. In such cases, a full refund or alternative arrangements will be offered.
              </p>
              
               <p>
                <strong>Important Notes:</strong> Refunds depend on the policies of the hotels and airlines. 
              </p>

            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                4. Travel Documents
              </h2>
              <p>
              Clients are responsible for obtaining valid passports, which must have at least six months of validity remaining before expiry; passports with only five months or less remaining are not accepted. Clients must also secure their own visas, travel insurance, and all other required travel documents. Destiview can assist with visa applications but is not liable for any visa refusals or processing delays.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                5. Travel Insurance
              </h2>
              <p>
                We strongly recommend that all travelers purchase comprehensive travel insurance covering medical 
                expenses, trip cancellations, lost luggage, and other unforeseen circumstances. Destiview is not 
                liable for costs arising from incidents that would be covered by travel insurance.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                6. Itinerary Changes
              </h2>
              <p>
                While we make every effort to adhere to published itineraries, Destiview reserves the right to 
                modify itineraries due to weather conditions, political situations, or other factors beyond our control. 
                We will provide the best possible alternative arrangements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                7. Limitation of Liability
              </h2>
              <p>
                Destiview acts as an agent for hotels, airlines, transportation companies, and other service providers. 
                We are not liable for any injury, damage, loss, accident, delay, or irregularity arising from the acts 
                or defaults of these third-party providers. Our liability is limited to the amount paid for the booking.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                8. Client Responsibilities
              </h2>
              <p>
                Clients are expected to conduct themselves appropriately during tours and respect local customs, 
                laws, and fellow travelers. Destiview reserves the right to terminate services for any client whose 
                behavior is deemed disruptive or inappropriate, without refund.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                9. Complaints and Disputes
              </h2>
              <p>
                Any complaints should be reported immediately to our local representative or guide. 
                Formal written complaints must be submitted within 30 days of trip completion. 
                We will investigate and respond to all complaints promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                10. Governing Law
              </h2>
              <p>
                These Terms and Conditions are governed by the laws of India. Any disputes arising from these 
                terms shall be subject to the exclusive jurisdiction of the courts in Karnataka, India.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4" style={{ color: '#2a805d' }}>
                11. Contact Information
              </h2>
              <p>
                For questions regarding these Terms and Conditions, please contact us through our Contact page 
                or reach out to our customer service team.
              </p>
            </section>

            <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600">
              <p>Last Updated: January 2026</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
