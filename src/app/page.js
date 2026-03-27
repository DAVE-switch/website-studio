// Import at the top of the file
import OrderForm from "../components/OrderForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black overflow-x-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/WebCraft_studio_logo.png" alt="Webcraft Studio" className="h-24 sm:h-28 w-auto" />
            <span className="text-lg sm:text-xl font-bold">Webcraft Studio</span>
          </div>
          <nav className="hidden md:flex space-x-4 text-sm sm:text-base">
            <a href="#packages" className="text-gray-600 hover:text-black transition">Packages</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-black transition">How It Works</a>
            <a href="#contact" className="text-gray-600 hover:text-black transition">Contact</a>
          </nav>
          <div className="flex md:hidden flex-wrap gap-3 text-sm mt-3 w-full justify-center">
            <a href="#packages" className="text-gray-600 hover:text-black">Packages</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-black">How It Works</a>
            <a href="#contact" className="text-gray-600 hover:text-black">Contact</a>
          </div>
        </div>
      </header>

      <section className="text-center py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 flex flex-col sm:flex-row items-center justify-center sm:space-x-3">
          <img src="/WebCraft_studio_logo.png" alt="Webcraft Studio Logo" className="h-[110px] sm:h-[140px] w-auto mb-3 sm:mb-0" />
          <span>Webcraft Studio</span>
        </h1>
        <p className="text-base sm:text-lg mb-6 max-w-md sm:max-w-2xl mx-auto">
          Professional website services for individuals and small businesses. 
          Get your dream website built by experts in record time.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
          Get Started
        </button>
      </section>

      <section id="packages" className="py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">Our Packages</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="border p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">Starter</h3>
            <p className="text-2xl font-bold mb-3">$20</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 1 landing page</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Responsive design</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Contact section</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic SEO setup</li>
            </ul>
          </div>

          <div className="border p-6 rounded-xl shadow hover:shadow-lg transition border-blue-500">
            <h3 className="text-xl font-bold mb-3">Standard</h3>
            <p className="text-2xl font-bold mb-3">$50</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 3 pages</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Custom design</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Contact form</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Advanced SEO</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Social media integration</li>
            </ul>
          </div>

          <div className="border p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3">Premium</h3>
            <p className="text-2xl font-bold mb-3">$100</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Full business website</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Advanced setup</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> E-commerce functionality</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Content management system</li>
              <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 3 months support</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-10">How It Works</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">1</div>
            <h3 className="font-bold mb-2">Choose Package</h3>
            <p className="text-sm">Select the package that best fits your needs</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">2</div>
            <h3 className="font-bold mb-2">Submit Order</h3>
            <p className="text-sm">Fill out the order form with your requirements</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">3</div>
            <h3 className="font-bold mb-2">We Build</h3>
            <p className="text-sm">Our team creates your website</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">4</div>
            <h3 className="font-bold mb-2">Delivery</h3>
            <p className="text-sm">Receive your completed website</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">Delivery Time</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 border rounded-lg">
            <h3 className="font-bold text-xl mb-2">Starter</h3>
            <p className="text-3xl font-bold text-blue-600 mb-2">2-3 Days</p>
            <p className="text-gray-600">Quick turnaround for basic websites</p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <h3 className="font-bold text-xl mb-2">Standard</h3>
            <p className="text-3xl font-bold text-blue-600 mb-2">5-7 Days</p>
            <p className="text-gray-600">Perfect balance of quality and speed</p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <h3 className="font-bold text-xl mb-2">Premium</h3>
            <p className="text-3xl font-bold text-blue-600 mb-2">10-14 Days</p>
            <p className="text-gray-600">Comprehensive solution with attention to detail</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-10">Why Choose Us</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your website ready in record time without compromising quality</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="font-bold text-xl mb-2">Expert Design</h3>
            <p className="text-gray-600">Professional designers create modern, user-friendly websites</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="font-bold text-xl mb-2">Mobile First</h3>
            <p className="text-gray-600">All websites are fully responsive and optimized for all devices</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="font-bold text-xl mb-2">Ongoing Support</h3>
            <p className="text-gray-600">We provide continuous support and maintenance</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="font-bold text-xl mb-2">Affordable Pricing</h3>
            <p className="text-gray-600">Quality web services that fit your budget</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="font-bold text-xl mb-2">SEO Optimized</h3>
            <p className="text-gray-600">Built with search engine optimization in mind</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">Refund Policy</h2>
        <div className="max-w-2xl mx-auto">
          <p className="mb-4">We want you to be completely satisfied with our services.</p>
          <div className="bg-gray-50 p-6 rounded-lg text-left">
            <h3 className="font-bold mb-2">Refund Terms:</h3>
            <ul className="space-y-2 text-sm">
              <li>• Refund requests reviewed within 7 days of order</li>
              <li>• Full refund if work has not started</li>
              <li>• Partial refund available based on work completed</li>
              <li>• No refunds after final delivery</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-6 text-center bg-gray-50">
        <h2 className="text-3xl font-semibold mb-4">Contact Info</h2>
        <div className="max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">Email Support</h3>
              <p className="text-blue-600">fhatomtech@gmail.com</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Response Time</h3>
              <p>Within 24 hours</p>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="font-bold mb-2">Business Hours</h3>
            <p>Monday - Friday: 9AM - 6PM EST</p>
            <p>Weekend: Emergency support only</p>
          </div>
        </div>
      </section>

      {/* Add OrderForm here */}
      <section className="py-16 px-6">
        <OrderForm />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Webcraft Studio</h3>
            <p className="text-gray-400">Professional website services for individuals and small businesses.</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#packages" className="text-gray-400 hover:text-white">Packages</a></li>
              <li><a href="#how-it-works" className="text-gray-400 hover:text-white">How It Works</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/terms" className="text-gray-400 hover:text-white">Terms of Service</a></li>
              <li><a href="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
              <li><a href="/refund" className="text-gray-400 hover:text-white">Refund Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-400">fhatomtech@gmail.com</p>
            <p className="text-gray-400">Response within 24 hours</p>
            <p className="text-gray-400">Mon-Fri: 9AM-6PM EST</p>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">© 2026 Webcraft Studio. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}