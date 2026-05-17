export default function TransportationPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Transportation in China</h1>
          <p className="text-xl text-purple-100">Navigate China's cities and beyond with confidence</p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#metro" className="text-purple-600 hover:underline">Metro</a>
            <span className="text-gray-400">|</span>
            <a href="#taxi" className="text-purple-600 hover:underline">Taxis & DiDi</a>
            <span className="text-gray-400">|</span>
            <a href="#train" className="text-purple-600 hover:underline">High-Speed Train</a>
            <span className="text-gray-400">|</span>
            <a href="#bus" className="text-purple-600 hover:underline">Bus</a>
            <span className="text-gray-400">|</span>
            <a href="#tips" className="text-purple-600 hover:underline">Tips</a>
          </div>
        </div>
      </section>

      {/* Metro Section */}
      <section id="metro" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🚇 Metro Systems</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                China's major cities have world-class metro systems. Beijing, Shanghai, Guangzhou, Shenzhen, and many other cities have extensive subway networks that are fast, cheap, and easy to use.
              </p>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold mb-4">How to Use the Metro</h3>
                <ol className="space-y-3">
                  <li className="flex gap-3">
                    <span className="bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                    <span>Get a transit card (一卡通/交通卡) at any metro station</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                    <span>Load money onto the card (can use cash or Alipay)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                    <span>Tap in at the gate with your card</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">4</span>
                    <span>Tap out when you exit (fare is calculated by distance)</span>
                  </li>
                </ol>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <h3 className="font-semibold text-purple-800 mb-3">💰 Metro Costs</h3>
                <ul className="space-y-2 text-sm text-purple-700">
                  <li>• Base fare: ¥2-3 (varies by city)</li>
                  <li>• Distance-based pricing in most cities</li>
                  <li>• Maximum fare: ¥8-10 for longest journeys</li>
                  <li>• Transit cards offer slight discounts</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-3">📱 Apps for Metro</h3>
                <ul className="space-y-2 text-sm text-blue-700">
                  <li>• <strong>Metro Man</strong> - Offline maps, English interface</li>
                  <li>• <strong>City Metro</strong> - Multiple cities supported</li>
                  <li>• <strong>WeChat Mini Programs</strong> - Many cities have WeChat metro apps</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Taxi & DiDi Section */}
      <section id="taxi" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🚕 Taxis & Ride-Hailing (DiDi)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">🚖</div>
                <div>
                  <h3 className="text-xl font-bold">DiDi (滴滴出行)</h3>
                  <p className="text-sm text-gray-500">China's dominant ride-hailing app</p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Download before you arrive</strong>
                    <p className="text-sm text-gray-600">Available on App Store and Google Play</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Requires Chinese phone number</strong>
                    <p className="text-sm text-gray-600">You need a SIM card to verify your account</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>English interface available</strong>
                    <p className="text-sm text-gray-600">Switch language in settings</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Pay with WeChat or Alipay</strong>
                    <p className="text-sm text-gray-600">Cash also accepted but less convenient</p>
                  </div>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                <p className="text-sm text-amber-700">
                  <strong>Tip:</strong> Without a Chinese SIM, you can still use DiDi if you have a foreign number registered. However, verification codes may be problematic.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold mb-4">🚕 Regular Taxis</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Look for taxis with "出租" signs</li>
                  <li>• Ensure the meter (计价器) is running</li>
                  <li>• Have your destination written in Chinese</li>
                  <li>• Ask hotel concierge to write destination for you</li>
                  <li>• Night surcharges apply after 11 PM</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold mb-4">💰 DiDi vs Taxi Pricing</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>DiDi Express</span>
                    <span className="font-medium">¥6-15 base</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>DiDi Premier (higher-end)</span>
                    <span className="font-medium">¥15-30 base</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Regular Taxi</span>
                    <span className="font-medium">¥10-13 base</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Speed Train Section */}
      <section id="train" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🚄 High-Speed Trains (高铁)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">🚄</div>
                <div>
                  <h3 className="text-2xl font-bold">China's High-Speed Rail Network</h3>
                  <p className="text-gray-600">The world's largest high-speed rail network - over 42,000 km</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">How to Buy Tickets</h4>
                  <ol className="space-y-2 text-sm">
                    <li>1. <strong>12306.cn</strong> - Official website (English available)</li>
                    <li>2. <strong>12306 App</strong> - Mobile version</li>
                    <li>3. <strong>Station counters</strong> - Cash accepted</li>
                    <li>4. <strong>Trip.com</strong> - Third-party with English</li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Classes</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong>Second Class (二等座)</strong> - Standard, affordable</li>
                    <li>• <strong>First Class (一等座)</strong> - More legroom</li>
                    <li>• <strong>Business (商务座)</strong> - Premium service</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-4">⚡ Speed & Cost</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Speed</span>
                  <span className="font-medium">250-350 km/h</span>
                </div>
                <div className="flex justify-between">
                  <span>Beijing-Shanghai</span>
                  <span className="font-medium">¥550-1,800</span>
                </div>
                <div className="flex justify-between">
                  <span>Shanghai-Hangzhou</span>
                  <span className="font-medium">¥73-220</span>
                </div>
                <div className="flex justify-between">
                  <span>Beijing-Xian</span>
                  <span className="font-medium">¥500-1,200</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-white rounded-lg text-xs">
                Prices vary by class and train type (G/D/C trains)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bus Section */}
      <section id="bus" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🚌 Long-Distance Buses</h2>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4">When to Use Buses</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Routes not covered by trains</li>
                  <li>• More budget-friendly option</li>
                  <li>• Last-minute travel</li>
                  <li>• Reaching remote destinations</li>
                </ul>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> For popular routes, trains are usually faster and more comfortable. Buses are best for less traveled routes.
                  </p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-4">How to Buy Bus Tickets</h3>
                <ul className="space-y-2 text-sm">
                  <li>• <strong>Bus stations</strong> - Can pay with cash</li>
                  <li>• <strong>WeChat</strong> - "同程" or "携程" mini-programs</li>
                  <li>• <strong>Trip.com</strong> - English interface</li>
                  <li>• <strong>In major cities</strong> - May need Chinese ID</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Section */}
      <section id="flight" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">✈️ Domestic Flights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-semibold mb-4">Booking Platforms</h3>
              <ul className="space-y-2">
                <li>• <strong>Trip.com (ctrip.com)</strong> - English, widely used</li>
                <li>• <strong>Qunar</strong> - Good for budget flights</li>
                <li>• <strong>Air China官网</strong> - Direct booking</li>
                <li>• <strong>Skyscanner</strong> - International search</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
              <h3 className="font-semibold mb-4 text-purple-800">💰 Typical Flight Costs</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Beijing-Shanghai</span>
                  <span className="font-medium">¥500-1,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Beijing-Xian</span>
                  <span className="font-medium">¥400-1,200</span>
                </div>
                <div className="flex justify-between">
                  <span>Shanghai-Chengdu</span>
                  <span className="font-medium">¥800-2,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="py-12 bg-purple-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">💡 Transportation Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold mb-3">🚇 Metro Tips</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Rush hour (8-9 AM, 6-7 PM) is extremely crowded</li>
                <li>• Metro stations have English signs in major cities</li>
                <li>• Transfer times can be long - plan accordingly</li>
                <li>• Don't eat or drink on the metro</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold mb-3">🚕 Taxi Tips</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Always ensure meter is running</li>
                <li>• Keep hotel business card to show drivers</li>
                <li>• DiDi often cheaper than street taxis</li>
                <li>• Some drivers don't speak English</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold mb-3">🚄 Train Tips</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Book tickets 2-3 weeks in advance for popular routes</li>
                <li>• "G" trains are fastest (350 km/h)</li>
                <li>• Tickets can be refunded before departure</li>
                <li>• Bring passport - ticket check required</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-white rounded-xl p-6 shadow">
            <h3 className="font-semibold mb-4">🗺️ How to Show Directions to Locals</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium mb-2">Option 1: Screenshot</p>
                <p className="text-gray-600">Take a screenshot of your map and show it</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium mb-2">Option 2: Business Card</p>
                <p className="text-gray-600">Have your hotel write the address in Chinese</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium mb-2">Option 3: WeChat Location</p>
                <p className="text-gray-600">Share your location via WeChat (if you have it set up)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}