export default function Refund() {
  return (
    <div className="min-h-screen bg-white text-black py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">Our Commitment</h2>
            <p>We want you to be completely satisfied with our website development services. This refund policy outlines the terms under which refunds may be issued.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Refund Eligibility</h2>
            <p>Refund requests are considered under the following conditions:</p>
            
            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <h3 className="font-bold text-lg mb-3">Full Refund (100%)</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Requested within 7 days of order placement</li>
                <li>No work has been started on your project</li>
                <li>Valid reason provided for cancellation</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <h3 className="font-bold text-lg mb-3">Partial Refund (50-75%)</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Requested within 7 days of order placement</li>
                <li>Initial work has been completed (design mockups, basic setup)</li>
                <li>Final delivery has not been made</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <h3 className="font-bold text-lg mb-3">No Refund</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Final website has been delivered</li>
                <li>Request made more than 7 days after order</li>
                <li>Client has approved the final delivery</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How to Request a Refund</h2>
            <p>To request a refund, please:</p>
            <ol className="list-decimal ml-6 mt-2">
              <li>Email us at fhatomtech@gmail.com</li>
              <li>Include your order number and contact information</li>
              <li>Provide a detailed reason for the refund request</li>
              <li>Allow 3-5 business days for review</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Refund Process</h2>
            <ul className="list-disc ml-6">
              <li>All refunds are processed through our payment provider (Paddle)</li>
              <li>Approved refunds will be credited to your original payment method</li>
              <li>Refund processing time may vary depending on your bank</li>
              <li>You will receive email confirmation once the refund is processed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Exceptions</h2>
            <p>We reserve the right to deny refund requests if:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>The request violates our terms of service</li>
              <li>Fraudulent activity is suspected</li>
              <li>The client has already received and approved the final deliverables</li>
              <li>The request is made after the 7-day window</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Project Modifications</h2>
            <p>If you're not satisfied with certain aspects of your website, we offer:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Free revisions within the scope of the original agreement</li>
              <li>Additional modifications at our standard hourly rate</li>
              <li>Upgrades to higher packages with credit for previous payment</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p>For refund inquiries, please contact us at:</p>
            <p>Email: fhatomtech@gmail.com</p>
            <p>Response time: Within 24 hours</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Policy Updates</h2>
            <p>We may update this refund policy periodically. Changes will be effective immediately upon posting to our website.</p>
          </section>

          <section>
            <p className="text-sm text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
