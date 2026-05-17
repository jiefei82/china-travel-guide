export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Complete Guide to Visiting China
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-100">
              Everything you need to know before your trip: visa requirements, payment methods, SIM cards, transportation, and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/visa" className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Visa Information →
              </a>
              <a href="/payment" className="bg-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors border border-red-500">
                Payment Guide →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates Banner */}
      <section className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">NEW</span>
            <span className="text-amber-800">
              <strong>2024-2025 Update:</strong> 240-hour transit visa exemptions, 15-day visa-free entry for Singapore & France, and new mobile payment options for foreigners.
            </span>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title text-center mb-12">Plan Your Trip</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="/visa" className="card group">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-red-600 transition-colors">Visa</h3>
              <p className="text-gray-600">Visa types, requirements, application process, and latest policy updates</p>
            </a>
            <a href="/payment" className="card group">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-red-600 transition-colors">Payment</h3>
              <p className="text-gray-600">Alipay, WeChat Pay, cash, and银行卡 tips for foreigners</p>
            </a>
            <a href="/connectivity" className="card group">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-red-600 transition-colors">SIM & WiFi</h3>
              <p className="text-gray-600">Buy SIM cards, connect to WiFi, and stay connected in China</p>
            </a>
            <a href="/transportation" className="card group">
              <div className="text-4xl mb-4">🚇</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-red-600 transition-colors">Transport</h3>
              <p className="text-gray-600">Metro, taxis, high-speed trains, and rideshare apps</p>
            </a>
          </div>
        </div>
      </section>

      {/* Why This Guide Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title text-center mb-12">Why Visit China?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏯</div>
              <h3 className="text-xl font-semibold mb-2">Rich Culture</h3>
              <p className="text-gray-600">5000 years of history, from the Great Wall to modern megacities</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🍜</div>
              <h3 className="text-xl font-semibold mb-2">Amazing Food</h3>
              <p className="text-gray-600">World-renowned cuisine from Sichuan spice to Cantonese dim sum</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🏔️</div>
              <h3 className="text-xl font-semibold mb-2"> Diverse Landscapes</h3>
              <p className="text-gray-600">From tropical beaches to Himalayan peaks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section - Key Info for Visitors */}
      <section className="py-16 bg-red-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title text-center mb-12">Common Challenges for First-Time Visitors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">💰</span> Payment Difficulties
              </h3>
              <p className="text-gray-600 mb-4">Many shops in China don't accept foreign credit cards. WeChat Pay and Alipay are essential.</p>
              <a href="/payment" className="text-red-600 font-medium hover:underline">Learn how to set up →</a>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">📵</span> No SIM Card
              </h3>
              <p className="text-gray-600 mb-4">Without a Chinese SIM card, you can't use many apps (DiDi, WeChat, etc.)</p>
              <a href="/connectivity" className="text-red-600 font-medium hover:underline">Get a SIM card guide →</a>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">📝</span> Visa Confusion
              </h3>
              <p className="text-gray-600 mb-4">China's visa policy is complex. Transit visas, visa-free entry, and application requirements change frequently.</p>
              <a href="/visa" className="text-red-600 font-medium hover:underline">Check visa requirements →</a>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <span className="text-2xl">🚕</span> Transportation
              </h3>
              <p className="text-gray-600 mb-4">Language barriers make taking taxis difficult. Apps like DiDi help but require a Chinese phone number.</p>
              <a href="/transportation" className="text-red-600 font-medium hover:underline">View transport options →</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Plan Your China Trip?</h2>
          <p className="text-xl text-blue-100 mb-8">Start with our visa guide to understand entry requirements</p>
          <a href="/visa" className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block">
            Explore Visa Options →
          </a>
        </div>
      </section>
    </div>
  )
}