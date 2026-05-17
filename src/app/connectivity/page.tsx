export default function ConnectivityPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SIM Cards & Connectivity</h1>
          <p className="text-xl text-blue-100">Stay connected in China - essential for using apps, maps, and more</p>
        </div>
      </section>

      {/* Why You Need a Chinese SIM */}
      <section className="bg-red-50 border-b border-red-200 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📵</span>
            <span className="text-red-800">
              <strong>Critical:</strong> Without a Chinese SIM card, you cannot use DiDi (ride-hailing), WeChat Pay, Alipay verification, and many other essential apps.
            </span>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#sim" className="text-blue-600 hover:underline">Buying SIM</a>
            <span className="text-gray-400">|</span>
            <a href="#carriers" className="text-blue-600 hover:underline">Carriers</a>
            <span className="text-gray-400">|</span>
            <a href="#wifi" className="text-blue-600 hover:underline">WiFi</a>
            <span className="text-gray-400">|</span>
            <a href="#apps" className="text-blue-600 hover:underline">Essential Apps</a>
          </div>
        </div>
      </section>

      {/* Buying SIM Section */}
      <section id="sim" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📱 Buying a SIM Card in China</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Where to Buy</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✈️</span>
                  <div>
                    <strong>Airport (Recommended)</strong>
                    <p className="text-sm text-gray-600">Most major airports have carrier kiosks. Beijing, Shanghai, Guangzhou all have China Mobile, China Unicom, and China Telecom counters. Bring your passport.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏢</span>
                  <div>
                    <strong>City Carrier Stores</strong>
                    <p className="text-sm text-gray-600">Look for "移动" (Mobile), "联通" (Unicom), or "电信" (Telecom) stores. More options but requires more navigation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🏨</span>
                  <div>
                    <strong>Hotel Concierge</strong>
                    <p className="text-sm text-gray-600">Some hotels can help arrange SIM cards, especially larger international chains.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Requirements</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <span>Valid passport (required for registration)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <span>Completed registration form (store provides)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <span>Unlocked phone (check before traveling)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">✓</span>
                  <span>Cash or Alipay for payment</span>
                </li>
              </ul>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">SIM cards are registered to your passport for security purposes - this is mandatory in China.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carriers Section */}
      <section id="carriers" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📡 Major Carriers Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">📶</div>
                <h3 className="text-xl font-bold">China Mobile</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Largest carrier with best coverage, especially in rural areas</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Coverage</span>
                  <span className="font-medium text-green-600">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">4G/LTE</span>
                  <span className="font-medium">Widespread</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">5G</span>
                  <span className="font-medium">Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tourist Package</span>
                  <span className="font-medium text-blue-600">Yes</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                <p className="text-xs text-gray-600">Best for: Travelers going outside major cities</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">📶</div>
                <h3 className="text-xl font-bold">China Unicom</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Good for data-heavy users, popular among foreigners</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Coverage</span>
                  <span className="font-medium text-green-600">Good</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">4G/LTE</span>
                  <span className="font-medium">Widespread</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">5G</span>
                  <span className="font-medium">Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tourist Package</span>
                  <span className="font-medium text-blue-600">Yes</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                <p className="text-xs text-orange-600">Best for: Data users, app-heavy travelers</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">📶</div>
                <h3 className="text-xl font-bold">China Telecom</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Strong in certain regions, CDMA heritage</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Coverage</span>
                  <span className="font-medium text-yellow-600">Good</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">4G/LTE</span>
                  <span className="font-medium">Widespread</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">5G</span>
                  <span className="font-medium">Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tourist Package</span>
                  <span className="font-medium text-blue-600">Yes</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                <p className="text-xs text-gray-600">Best for: Users in电信strong areas</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">💰 Typical Tourist Packages</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-lg p-4">
                <p className="font-medium">15-Day Package</p>
                <p className="text-2xl font-bold text-blue-600">¥100-150</p>
                <p className="text-gray-500">~10GB data + calls</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="font-medium">30-Day Package</p>
                <p className="text-2xl font-bold text-blue-600">¥150-200</p>
                <p className="text-gray-500">~20GB data + calls</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="font-medium">Prepaid Top-up</p>
                <p className="text-2xl font-bold text-blue-600">¥50-100</p>
                <p className="text-gray-500">Pay as you go</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WiFi Section */}
      <section id="wifi" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📶 Free WiFi in China</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Where WiFi is Available</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 bg-white rounded-lg p-3 shadow">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Hotels</strong>
                    <p className="text-sm text-gray-600">Most hotels offer free WiFi, though quality varies</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 bg-white rounded-lg p-3 shadow">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Cafes & Restaurants</strong>
                    <p className="text-sm text-gray-600">Starbucks, McDonald's, and local cafes often have free WiFi</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 bg-white rounded-lg p-3 shadow">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Airports</strong>
                    <p className="text-sm text-gray-600">Major airports have free WiFi (may require registration)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 bg-white rounded-lg p-3 shadow">
                  <span className="text-green-500">✓</span>
                  <div>
                    <strong>Shopping Malls</strong>
                    <p className="text-sm text-gray-600">Most large malls provide free WiFi</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="text-xl font-semibold mb-4 text-red-800">⚠️ WiFi Security Tips</h3>
              <ul className="space-y-3 text-sm text-red-700">
                <li>• Avoid public WiFi for banking or sensitive transactions</li>
                <li>• Don't connect to unknown/open WiFi networks</li>
                <li>• Use a VPN for additional security (see below)</li>
                <li>• Many "free WiFi" networks require phone number verification</li>
                <li>• Hotel WiFi is generally more secure than public hotspots</li>
              </ul>
              <div className="mt-4 p-3 bg-red-100 rounded-lg">
                <p className="text-sm text-red-800">
                  <strong>Recommendation:</strong> Use your mobile data as primary connection. Public WiFi can be unreliable and insecure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VPN Section */}
      <section id="vpn" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🔒 VPNs in China</h2>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Important Notes</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500">⚠️</span>
                    <span>VPNs operate in a legal gray area in China</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500">⚠️</span>
                    <span>Government occasionally blocks VPN services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500">⚠️</span>
                    <span>Free VPNs are often unreliable or unsafe</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-500">⚠️</span>
                    <span>Some VPN apps may not work at all times</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold mb-4">Recommended VPN Services</h3>
                <ul className="space-y-2 text-sm">
                  <li>• ExpressVPN</li>
                  <li>• NordVPN</li>
                  <li>• Surfshark</li>
                  <li>• VyprVPN</li>
                </ul>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">Subscribe and install before arriving in China</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Apps Section */}
      <section id="apps" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📲 Essential Apps for China</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">🚕</div>
              <h3 className="font-semibold">DiDi (滴滴)</h3>
              <p className="text-sm text-gray-600">China's main ride-hailing app. Requires Chinese phone number.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">🗺️</div>
              <h3 className="font-semibold">Gaode Maps (高德)</h3>
              <p className="text-sm text-gray-600">Best navigation app in China. Works offline too.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">🚇</div>
              <h3 className="font-semibold">Metro Man</h3>
              <p className="text-sm text-gray-600">Beijing/Shanghai metro maps offline. Essential for cities.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">🍜</div>
              <h3 className="font-semibold">Meituan (美团)</h3>
              <p className="text-sm text-gray-600">Food delivery, restaurant reviews, ticket booking.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-semibold">WeChat</h3>
              <p className="text-sm text-gray-600">All-in-one messaging, payment, and social app.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-semibold">Alipay</h3>
              <p className="text-sm text-gray-600">Payment, utilities, transport tickets.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">🏨</div>
              <h3 className="font-semibold">Trip.com</h3>
              <p className="text-sm text-gray-600">Hotels, flights, trains - has English interface.</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-3xl mb-2">📷</div>
              <h3 className="font-semibold">Pleco</h3>
              <p className="text-sm text-gray-600">Chinese-English dictionary with camera translation.</p>
            </div>
          </div>
          <div className="mt-6 bg-amber-50 rounded-xl p-4 border border-amber-200">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> Most Chinese apps require a Chinese phone number for full functionality. Download and set up what you can before arriving.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}