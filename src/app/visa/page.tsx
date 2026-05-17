export default function VisaPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">China Visa Guide</h1>
          <p className="text-xl text-red-100">Everything you need to know about entering China</p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#types" className="text-red-600 hover:underline">Visa Types</a>
            <span className="text-gray-400">|</span>
            <a href="#policy" className="text-red-600 hover:underline">2024-2025 Policy Updates</a>
            <span className="text-gray-400">|</span>
            <a href="#requirements" className="text-red-600 hover:underline">Requirements</a>
            <span className="text-gray-400">|</span>
            <a href="#process" className="text-red-600 hover:underline">Application Process</a>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section id="types" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Visa Types</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-red-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">Purpose</th>
                  <th className="px-6 py-4 text-left">Duration</th>
                  <th className="px-6 py-4 text-left">Entries</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">L - Tourist</td>
                  <td className="px-6 py-4">Tourism, visiting friends/family</td>
                  <td className="px-6 py-4">30-60 days</td>
                  <td className="px-6 py-4">Single/Double/Multi</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">M - Commercial</td>
                  <td className="px-6 py-4">Business activities, trade</td>
                  <td className="px-6 py-4">30-60 days</td>
                  <td className="px-6 py-4">Single/Double/Multi</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">F - Exchange</td>
                  <td className="px-6 py-4">Non-commercial exchanges, lectures</td>
                  <td className="px-6 py-4">30-60 days</td>
                  <td className="px-6 py-4">Single/Double/Multi</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Q1/Q2 - Family</td>
                  <td className="px-6 py-4">Family reunification</td>
                  <td className="px-6 py-4">Q1: Long-term | Q2: Short-term</td>
                  <td className="px-6 py-4">Multi</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">G - Transit</td>
                  <td className="px-6 py-4">Through China to third country</td>
                  <td className="px-6 py-4">Up to 240 hours (10 days)</td>
                  <td className="px-6 py-4">Single</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">S1/S2 - Private</td>
                  <td className="px-6 py-4">Personal matters, visiting foreigners in China</td>
                  <td className="px-6 py-4">S1: Long-term | S2: Short-term</td>
                  <td className="px-6 py-4">Multi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Policy Updates 2024-2025 */}
      <section id="policy" className="py-12 bg-green-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📢 2024-2025 Policy Updates</h2>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow border-l-4 border-green-500">
              <h3 className="text-lg font-semibold mb-2">240-Hour Transit Visa Exemption</h3>
              <p className="text-gray-600 mb-3">Foreign nationals from 54 countries can transit through Chinese airports for up to 240 hours (10 days) without a visa. Applicable airports include Beijing, Shanghai, Guangzhou, and more.</p>
              <div className="text-sm text-gray-500">
                <strong>Requirements:</strong> Must have confirmed onward tickets, valid passport, and stay within designated areas
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow border-l-4 border-green-500">
              <h3 className="text-lg font-semibold mb-2">15-Day Visa-Free Entry (Singapore & France)</h3>
              <p className="text-gray-600 mb-3">Citizens of Singapore and France can enter China for up to 15 days without a visa for tourism, business, or transit purposes.</p>
              <div className="text-sm text-gray-500">
                <strong>Note:</strong> This is a reciprocal agreement - Chinese citizens of these countries also enjoy similar benefits
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold mb-2">Hainan Island Visa-Free Access</h3>
              <p className="text-gray-600 mb-3">Foreign tourists from 59 countries can visit Hainan province visa-free for up to 30 days. Includesstay in hotel, medical treatment, or sports events.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold mb-2">Cruise Ship Visa-Free Policy</h3>
              <p className="text-gray-600 mb-3">Foreign tourists arriving by cruise ship at Shanghai port can stay visa-free for up to 15 days, covering 20+ countries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section id="requirements" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">General Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Documents Needed</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Valid passport (must be valid for at least 6 months beyond your entry date)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Completed visa application form (Form V.1)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Recent passport photo (48mm × 33mm, white background)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Proof of accommodation in China (hotel bookings, invitation letter)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Round-trip air ticket or travel itinerary</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Proof of financial capability (bank statements)</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Additional for Business Visa (M)</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">•</span>
                  <span>Invitation letter from Chinese business partner</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">•</span>
                  <span>Business license of inviting company</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">•</span>
                  <span>Visa notification letter (PU/TE invitation)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section id="process" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Application Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow text-center">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Prepare Documents</h3>
              <p className="text-sm text-gray-600">Gather all required documents based on your visa type</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow text-center">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Submit Application</h3>
              <p className="text-sm text-gray-600">Apply at Chinese embassy/consulate or authorized agency</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow text-center">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Pay Fee & Wait</h3>
              <p className="text-sm text-gray-600">Pay processing fee (varies by country and visa type)</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow text-center">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Collect Passport</h3>
              <p className="text-sm text-gray-600">Collect your passport with visa or use express delivery</p>
            </div>
          </div>
          <div className="mt-8 bg-amber-50 rounded-xl p-6 border border-amber-200">
            <h3 className="font-semibold text-amber-800 mb-2">⏱️ Processing Times</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Regular:</span> 4-5 business days
              </div>
              <div>
                <span className="font-medium">Express:</span> 2-3 business days (+30% fee)
              </div>
              <div>
                <span className="font-medium">Urgent:</span> Next day (+50% fee)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">Can I extend my visa in China?</h3>
              <p className="text-gray-600">Yes, you can apply for visa extension at the local Public Security Bureau (PSB) immigration office. Extensions are typically granted for 30 days maximum and require valid reasons.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">What if my visa expires?</h3>
              <p className="text-gray-600">Overstaying without permission can result in fines (¥500-¥1000 per day), detention, and future entry bans. Contact the PSB immediately if you realize you've overstayed.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">Can I work on a tourist visa?</h3>
              <p className="text-gray-600">No. Working requires a proper work visa (Z visa) and work permit. Teaching English requires specific qualifications and visas.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold mb-2">Is visa on arrival available?</h3>
              <p className="text-gray-600">Limited visa-on-arrival exists for some countries at specific ports. However, it's not guaranteed and applying in advance is strongly recommended.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}