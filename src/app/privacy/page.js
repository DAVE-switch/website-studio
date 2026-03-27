export default function Privacy() {
  return (
    <div className="min-h-screen bg-white text-black py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Submit an order through our website</li>
              <li>Contact us for support</li>
              <li>Sign up for our newsletter</li>
            </ul>
            <p className="mt-2">This information may include:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Name and email address</li>
              <li>Payment information (processed securely by Paddle)</li>
              <li>Website requirements and project details</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Provide and maintain our website development services</li>
              <li>Process payments and manage orders</li>
              <li>Communicate with you about your project</li>
              <li>Provide customer support</li>
              <li>Improve our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Payment Processing</h2>
            <p>All payment transactions are processed securely through Paddle. We do not store or have access to your full payment card details. Paddle handles all payment processing in compliance with PCI DSS standards.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Storage and Security</h2>
            <p>We implement appropriate security measures to protect your personal information:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Secure HTTPS encryption for all data transmission</li>
              <li>Secure database storage for project information</li>
              <li>Access controls to limit data access to authorized personnel</li>
              <li>Regular security updates and monitoring</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc ml-6 mt-2">
              <li><strong>Paddle:</strong> For payment processing</li>
              <li><strong>Firebase:</strong> For order management and data storage</li>
              <li><strong>Vercel:</strong> For website hosting</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
            <p>We retain your information for as long as necessary to:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Fulfill the services you requested</li>
              <li>Comply with legal obligations</li>
              <li>Resolve disputes and enforce our agreements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc ml-6 mt-2">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to processing of your personal information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Cookies</h2>
            <p>Our website uses essential cookies to provide basic functionality and improve your experience. You can control cookie settings through your browser preferences.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. International Data Transfers</h2>
            <p>Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Changes to This Policy</h2>
            <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <p>Email: fhatomtech@gmail.com</p>
          </section>

          <section>
            <p className="text-sm text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
