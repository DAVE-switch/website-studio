export default function Terms() {
  return (
    <div className="min-h-screen bg-white text-black py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using Webcraft Studio's services, you accept and agree to be bound by the terms and provision of this agreement.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Services Description</h2>
            <p>Webcraft Studio provides professional website development services including:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Starter Package: 1 landing page, responsive design, contact section, basic SEO</li>
              <li>Standard Package: 3 pages, custom design, contact form, advanced SEO, social media integration</li>
              <li>Premium Package: Full business website, e-commerce functionality, CMS, 3 months support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Payment Terms</h2>
            <p>All payments are processed securely through Paddle. By placing an order, you agree to:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Provide accurate payment information</li>
              <li>Pay the full amount before work begins</li>
              <li>Understand that all sales are final once work has started</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Delivery Timeline</h2>
            <ul className="list-disc ml-6">
              <li>Starter Package: 2-3 business days</li>
              <li>Standard Package: 5-7 business days</li>
              <li>Premium Package: 10-14 business days</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Client Responsibilities</h2>
            <p>Client agrees to:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Provide all necessary content and materials in a timely manner</li>
              <li>Respond to requests for feedback within 48 hours</li>
              <li>Ensure all provided content is legal and does not infringe on copyrights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Intellectual Property</h2>
            <p>Upon final payment, clients receive full ownership of the delivered website. Webcraft Studio retains the right to display the work in our portfolio.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Refund Policy</h2>
            <p>Refund requests are reviewed within 7 days of order:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Full refund if work has not started</li>
              <li>Partial refund based on work completed</li>
              <li>No refunds after final delivery</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p>Webcraft Studio shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Contact Information</h2>
            <p>For questions about these terms, contact us at: fhatomtech@gmail.com</p>
          </section>

          <section>
            <p className="text-sm text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
