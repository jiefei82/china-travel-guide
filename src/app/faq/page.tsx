export default function FAQPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-700 to-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300">Quick answers to common questions about visiting China</p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#visa" className="text-gray-700 hover:underline">Visa</a>
            <span className="text-gray-400">|</span>
            <a href="#payment" className="text-gray-700 hover:underline">Payment</a>
            <span className="text-gray-400">|</span>
            <a href="#connectivity" className="text-gray-700 hover:underline">SIM & Internet</a>
            <span className="text-gray-400">|</span>
            <a href="#transport" className="text-gray-700 hover:underline">Transport</a>
            <span className="text-gray-400">|</span>
            <a href="#general" className="text-gray-700 hover:underline">General</a>
          </div>
        </div>
      </section>

      {/* Visa FAQ */}
      <section id="visa" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📋 Visa Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Do I need a visa for China?</h3>
              <p className="text-gray-600">Most foreign nationals need a visa. However, there are visa-free arrangements for citizens of some countries (Singapore, France, etc.) for short stays up to 15 days. Also, many nationalities can use the 240-hour transit visa exemption at major airports.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">How long does it take to get a Chinese visa?</h3>
              <p className="text-gray-600">Standard processing is 4-5 business days. Express processing (2-3 days) is available for an additional fee (around 30% extra). Urgent processing (next day) costs 50%+ more.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Can I extend my Chinese visa?</h3>
              <p className="text-gray-600">Yes, you can apply for extension at the local Public Security Bureau (PSB) immigration office before your current visa expires. Extensions are typically granted for up to 30 days, but approval is not guaranteed.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">What happens if I overstay my visa?</h3>
              <p className="text-gray-600">Overstaying can result in fines (¥500-1000 per day), possible detention, and future entry bans to China. Always contact the PSB if you realize you'll overstay - it's better to resolve the situation proactively.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment FAQ */}
      <section id="payment" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">💰 Payment Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Can I use my credit card in China?</h3>
              <p className="text-gray-600">Credit card acceptance for foreign cards is very limited in China. You can use them at international hotels, major airports, and some high-end restaurants. However, most local shops, restaurants, and markets only accept Chinese mobile payment (Alipay/WeChat Pay) or cash.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Do I need Alipay or WeChat Pay?</h3>
              <p className="text-gray-600">Yes, you essentially need one of these for everyday purchases in China. Without them, you'll struggle to pay at most small shops, restaurants, and markets. Set them up before your trip if possible.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Can foreigners use Alipay and WeChat Pay?</h3>
              <p className="text-gray-600">Yes, but with restrictions. Foreigners can verify Alipay with their passport and link international cards. WeChat Pay also accepts foreign verification. However, some features may be limited compared to Chinese users.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Should I bring cash to China?</h3>
              <p className="text-gray-600">Yes, bring some Chinese Yuan (CNY) for emergencies and places that don't accept mobile payment. Exchange some money at your local bank before traveling, or use ATMs at Chinese airports/banks upon arrival.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Can I get a tax refund in China?</h3>
              <p className="text-gray-600">Yes, purchases over ¥500 at participating stores can qualify for tax refund. Look for "TAX FREE" or "退税" signs. Keep your invoice and request a refund form, then process it at the airport customs before departure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Connectivity FAQ */}
      <section id="connectivity" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">📱 SIM & Internet Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Should I buy a SIM card in China?</h3>
              <p className="text-gray-600">Yes, strongly recommended. Without a Chinese SIM card, you cannot verify WeChat Pay, use DiDi (ride-hailing), or receive SMS for many apps. The registration process requires your passport.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Where can I buy a SIM card?</h3>
              <p className="text-gray-600">You can buy SIM cards at major airports (Beijing, Shanghai, Guangzhou, etc.), carrier stores (China Mobile, China Unicom, China Telecom), and some hotels. Bring your passport as it's required for registration.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">How much does data cost in China?</h3>
              <p className="text-gray-600">Tourist packages typically cost ¥100-200 for 15-30 days with 10-20GB of data. Prepaid top-ups are also available. China's data costs are relatively low compared to many countries.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Will my phone work in China?</h3>
              <p className="text-gray-600">Most modern phones work in China if they're unlocked. China uses LTE bands that are compatible with most global phones. 5G is available in major cities. Ensure your phone is not network-locked before traveling.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Are VPNs legal in China?</h3>
              <p className="text-gray-600">VPNs exist in a legal gray area. They are not openly blocked but government occasionally restricts access to VPN services. Many tourists and expats use them. It's recommended to subscribe and install before arriving in China.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Transport FAQ */}
      <section id="transport" className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🚇 Transportation Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Is English spoken on public transport?</h3>
              <p className="text-gray-600">In major cities (Beijing, Shanghai, Guangzhou, Shenzhen), metro signs and announcements often have English. However, metro staff may not speak English. In smaller cities, English signage is limited.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">How do I use DiDi without speaking Chinese?</h3>
              <p className="text-gray-600">Download DiDi before arriving and switch the language to English in settings. Set your destination by typing or using the map. Payment can be made via Alipay/WeChat or cash. The app works with English interface in major cities.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Do I need a reservation for high-speed trains?</h3>
              <p className="text-gray-600">It's recommended to book tickets 2-3 weeks in advance for popular routes (Beijing-Shanghai, etc.). You can book through 12306.cn, the mobile app, at station counters, or via Trip.com.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Is it safe to take taxis in China?</h3>
              <p className="text-gray-600">Yes, taxis are generally safe. Ensure the meter is running. Use DiDi for more transparency about pricing and route. Keep your hotel's business card with you to show drivers your destination.</p>
            </div>
          </div>
        </div>
      </section>

      {/* General FAQ */}
      <section id="general" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">🌍 General Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">What plug type is used in China?</h3>
              <p className="text-gray-600">China uses Type A (two flat pins) and Type I (three angled pins) plugs. The standard voltage is 220V/50Hz. Most modern phone chargers (like those from Apple, Samsung) work with voltage converters built-in - check your device. You'll need a plug adapter for Type A/B (US-style) outlets.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">What should I do in an emergency?</h3>
              <p className="text-gray-600">Police: 110 | Ambulance: 120 | Fire: 119 | English-language support is limited. Keep your hotel's card with your address in Chinese. Major hotels often have English-speaking staff who can help in emergencies.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Is China safe for tourists?</h3>
              <p className="text-gray-600">China is generally very safe for tourists. Violent crime is rare. However, be aware of common scams targeting tourists, particularly at tourist sites (fake museums, overpriced taxis, etc.). Use common sense and trust recommendations from reputable sources.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Can I use Google services in China?</h3>
              <p className="text-gray-600">Google services (Search, Gmail, Maps, YouTube, etc.) are blocked in China. You'll need a VPN to access them. Alternative services like Baidu (search), Gaode (maps), and Youku (video) work instead.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="font-semibold text-lg mb-3">Should I learn some Chinese before visiting?</h3>
              <p className="text-gray-600">Basic English is spoken in major tourist areas, hotels, and international chains. However, learning a few common phrases (hello, thank you, how much, where is...) goes a long way. Download a translation app like Pleco for help.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl text-blue-100 mb-8">Check our detailed guides or search online for the latest updates</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/visa" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Visa Guide →
            </a>
            <a href="/payment" className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
              Payment Guide →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}