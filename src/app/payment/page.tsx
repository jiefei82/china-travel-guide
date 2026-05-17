export default function PaymentPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Payment in China</h1>
          <p className="text-xl text-green-100">Everything you need to know about paying in China - the biggest challenge for foreign visitors</p>
        </div>
      </section>

      {/* Pain Point Alert */}
      <section className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚠️</span>
            <span className="text-amber-800">
              <strong>Important:</strong> Many small shops, restaurants, and markets in China don't accept foreign credit cards or cash in USD/EUR. You need Alipay or WeChat Pay.
            </span>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#alipay" className="text-green-600 hover:underline">Alipay</a>
            <span className="text-gray-400">|</span>
            <a href="#wechat" className="text-green-600 hover:underline">WeChat Pay</a>
            <span className="text-gray-400">|</span>
            <a href="#cash" className="text-green-600 hover:underline">Cash & Cards</a>
            <span className="text-gray-400">|</span>
            <a href="#tips" className="text-green-600 hover:underline">Tips</a>
          </div>
        </div>
      </section>

      {/* Alipay Section */}
      <section id="alipay" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">💳</div>
              <div>
                <h2 className="text-3xl font-bold">Alipay (支付宝)</h2>
                <p className="text-gray-600">The most popular payment app in China</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-green-700">How to Set Up (Foreigners)</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                    <div>
                      <strong>Download Alipay</strong>
                      <p className="text-sm text-gray-600">Get it from App Store or Google Play before your trip</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                    <div>
                      <strong>Switch to English</strong>
                      <p className="text-sm text-gray-600">Tap "我的" → settings icon → select English (if available)</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                    <div>
                      <strong>Verify with Foreign Passport</strong>
                      <p className="text-sm text-gray-600">Go to "身份信息" (Identity) → add passport info → complete verification</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">4</span>
                    <div>
                      <strong>Link International Card</strong>
                      <p className="text-sm text-gray-600">MasterCard, Visa, or American Express cards can be linked (may have restrictions)</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold mb-4">💰 Key Features</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Scan-to-pay at any merchant</li>
                  <li>• Pay utilities, transport, food delivery</li>
                  <li>• Transfer money to other Alipay users</li>
                  <li>• "Ant Group" investment features</li>
                  <li>• English interface available</li>
                </ul>
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Tip:</strong> Some merchants require minimum purchase (¥1-5) when using Alipay with foreign cards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WeChat Pay Section */}
      <section id="wechat" className="py-12 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">💬</div>
              <div>
                <h2 className="text-3xl font-bold">WeChat Pay (微信支付)</h2>
                <p className="text-gray-600">Integrated with WeChat messaging app</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-700">How to Set Up (Foreigners)</h3>
                <ol className="space-y-4">
                  <li className="flex gap-3">
                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                    <div>
                      <strong>Download WeChat</strong>
                      <p className="text-sm text-gray-600">Get WeChat and create an account with your foreign phone number</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                    <div>
                      <strong>Complete WeChat Pay Verification</strong>
                      <p className="text-sm text-gray-600">Go to Me → Pay → "Pay" → verify with passport information</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                    <div>
                      <strong>Link Credit Card</strong>
                      <p className="text-sm text-gray-600">Add your international card (Visa/MasterCard/Amex)</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">4</span>
                    <div>
                      <strong>Add Money (if needed)</strong>
                      <p className="text-sm text-gray-600">Some features require adding funds to WeChat Wallet via "Top Up"</p>
                    </div>
                  </li>
                </ol>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold mb-4">💬 Key Features</h3>
                <ul className="space-y-2 text-sm">
                  <li>• Built into WeChat (already used for messaging)</li>
                  <li>• "Scan" to pay at stores</li>
                  <li>• Send red envelopes to friends</li>
                  <li>• Pay via "favorites" in WeChat</li>
                  <li>• Access mini-apps for services</li>
                </ul>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> WeChat Pay has more restrictions for foreign accounts than Alipay. Some functions may be limited.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cash & Cards Section */}
      <section id="cash" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">💵 Cash & Credit Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-semibold mb-4">Where Cash Works</h3>
              <ul className="space-y-2 text-sm">
                <li>• Major hotels (5-star)</li>
                <li>• International restaurant chains</li>
                <li>• Large shopping malls</li>
                <li>• Airport duty-free shops</li>
                <li>• Some tourist attractions</li>
              </ul>
              <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-600">Most other places prefer mobile payment</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-semibold mb-4">Where Cards Work</h3>
              <ul className="space-y-2 text-sm">
                <li>• International hotel chains</li>
                <li>• Major airports</li>
                <li>• High-end supermarkets (Metro, Walmart)</li>
                <li>• Some foreign restaurants</li>
                <li>• Online bookings (some sites)</li>
              </ul>
              <div className="mt-4 p-3 bg-red-50 rounded-lg">
                <p className="text-sm text-red-600">Credit cards have very limited acceptance in China</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-semibold mb-4">ATM & Currency Exchange</h3>
              <ul className="space-y-2 text-sm">
                <li>• ATMs available at banks and airports</li>
                <li>• Use cards with low foreign transaction fees</li>
                <li>• Currency exchange at airports and banks</li>
                <li>• Avoid exchange bureaus (poor rates)</li>
                <li>• ATMs often have withdrawal limits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Comparison Table */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Payment Method Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Method</th>
                  <th className="px-6 py-4 text-left">Acceptance</th>
                  <th className="px-6 py-4 text-left">Setup Difficulty</th>
                  <th className="px-6 py-4 text-left">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Alipay</td>
                  <td className="px-6 py-4">Very High</td>
                  <td className="px-6 py-4">Medium</td>
                  <td className="px-6 py-4">Most日常 purchases</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">WeChat Pay</td>
                  <td className="px-6 py-4">Very High</td>
                  <td className="px-6 py-4">Medium</td>
                  <td className="px-6 py-4">If you already use WeChat</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Cash (CNY)</td>
                  <td className="px-6 py-4">Medium</td>
                  <td className="px-6 py-4">Easy</td>
                  <td className="px-6 py-4">Small shops, tips, emergencies</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Credit Card</td>
                  <td className="px-6 py-4">Low</td>
                  <td className="px-6 py-4">Easy</td>
                  <td className="px-6 py-4">Hotels, airports, major stores</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">UnionPay (银联)</td>
                  <td className="px-6 py-4">High</td>
                  <td className="px-6 py-4">Easy</td>
                  <td className="px-6 py-4">ATM withdrawals, some stores</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">💡 Pro Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">Before You Travel</h3>
              <ul className="space-y-2 text-sm text-green-700">
                <li>• Download and set up both Alipay and WeChat before arriving</li>
                <li>• Bring a credit card that doesn't charge foreign transaction fees</li>
                <li>• Exchange some CNY at your local bank for immediate needs</li>
                <li>• Notify your bank you'll be traveling to China to avoid card blocks</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3">When in China</h3>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Always carry some cash for small vendors</li>
                <li>• Keep your passport handy for verification</li>
                <li>• Don't rely solely on one payment method - have backups</li>
                <li>• Ask locals to help if you're stuck at payment</li>
                <li>• Major tourist areas have more card acceptance</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200">
              <h3 className="font-semibold text-amber-800 mb-3">Tax Refund</h3>
              <ul className="space-y-2 text-sm text-amber-700">
                <li>• Purchases over ¥500 qualify for tax refund</li>
                <li>• Look for "TAX FREE" or "退税" signs</li>
                <li>• Get the invoice and refund form at purchase</li>
                <li>• Process at airport customs before departure</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
              <h3 className="font-semibold text-red-800 mb-3">Common Mistakes to Avoid</h3>
              <ul className="space-y-2 text-sm text-red-700">
                <li>• Don't assume card machines work like in your country</li>
                <li>• Don't try to pay with USD/EUR at local shops</li>
                <li>• Don't forget to bring your passport for verification</li>
                <li>• Don't exceed your mobile payment limits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}