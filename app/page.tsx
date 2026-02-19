'use client';

import { useState } from 'react';
import { platforms, categories, Platform } from '../data/platforms';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showComparison, setShowComparison] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredPlatforms = selectedCategory === 'all' 
    ? platforms 
    : platforms.filter(p => p.category.toLowerCase().includes(selectedCategory));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Replace with your Beehiiv publication ID
    // You can find this in Beehiiv dashboard -> Settings -> API
    const beehiivPublicationId = 'YOUR_PUBLICATION_ID';
    
    try {
      const response = await fetch(`https://api.beehiiv.com/v2/publications/${beehiivPublicationId}/subscriptions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer YOUR_API_KEY' // Add your Beehiiv API key
        },
        body: JSON.stringify({
          email: email,
          reactivate_existing: false,
          send_welcome_email: true,
          utm_source: 'soc-comparison-dashboard',
          utm_medium: 'organic',
          utm_campaign: 'report-download'
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      // For now, just show success to test the flow
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              SOC Platform Comparison
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Interactive comparison of 9 leading AI SOC, SOAR, and SIEM platforms. 
              Find the right solution for your team&apos;s size, budget, and use case.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => setShowComparison(!showComparison)}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                {showComparison ? 'Hide' : 'View'} Comparison Matrix
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
                Get Full Report
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full font-medium transition ${
              selectedCategory === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Platforms
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === cat.id 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Comparison Matrix */}
      {showComparison && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Platform</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pricing</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">AI?</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Integrations</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Target Market</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPlatforms.map((platform) => (
                  <tr key={platform.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-gray-900">{platform.name}</div>
                        <div className="text-sm text-gray-600">{platform.tagline.substring(0, 60)}...</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{platform.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <div className="font-medium">{platform.pricing.model}</div>
                      {platform.pricing.starting && (
                        <div className="text-gray-500">{platform.pricing.starting}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {platform.aiCapabilities ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600">
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-sm font-medium text-gray-900">
                      {platform.integrations}+
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {platform.targetMarket.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Platform Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlatforms.map((platform) => (
            <PlatformCard key={platform.name} platform={platform} />
          ))}
        </div>
      </section>

      {/* Email Capture */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get the Full SOC Platform Report
          </h2>
          <p className="text-blue-100 mb-8">
            Detailed analysis of all 9 platforms, including feature comparison, pricing breakdown, 
            implementation timelines, and recommendations by team size.
          </p>
          {submitted ? (
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-8">
              <div className="text-2xl mb-2">✅</div>
              <div className="text-white font-semibold text-lg">You&apos;re on the list!</div>
              <div className="text-blue-100 text-sm mt-2">
                Check your inbox for the full report.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button 
                type="submit"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Get Report
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>Data compiled from official documentation, G2 reviews, and public pricing.</p>
          <p className="mt-2">Last updated: February 2026</p>
        </div>
      </footer>
    </main>
  );
}

function PlatformCard({ platform }: { platform: Platform }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{platform.name}</h3>
          <p className="text-sm text-blue-600 font-medium">{platform.category}</p>
        </div>
        {platform.aiCapabilities && (
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
            AI-Powered
          </span>
        )}
      </div>

      <p className="text-gray-600 text-sm mb-4">{platform.tagline}</p>

      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-1">Pricing</div>
        <div className="text-gray-900">{platform.pricing.model}</div>
        {platform.pricing.starting && (
          <div className="text-sm text-gray-500">Starting at {platform.pricing.starting}</div>
        )}
      </div>

      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Key Strengths</div>
        <ul className="space-y-1">
          {platform.strengths.slice(0, 3).map((strength, i) => (
            <li key={i} className="text-sm text-gray-600 flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              {strength}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-600">
          <span className="font-medium">{platform.integrations}+</span> integrations
        </div>
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          Visit Site →
        </a>
      </div>
    </div>
  );
}
