import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/report');
  };

  const handleLearnMore = () => {
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="py-20 px-8">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
            AI-Powered Civic Issue Intelligence
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Transform your city with smart issue reporting, AI-driven analysis, and efficient resolution tracking.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleGetStarted}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300"
            >
              Get Started
            </button>
            <button
              onClick={handleLearnMore}
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition duration-300"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="py-16 px-8 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="text-6xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-4">Report Issues</h3>
              <p className="text-gray-600">Upload photos, describe issues, and get instant AI feedback on credibility and priority.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-4">AI Analysis</h3>
              <p className="text-gray-600">Our AI classifies issues, detects duplicates, and assigns priority scores automatically.</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition duration-300">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-4">Track & Resolve</h3>
              <p className="text-gray-600">Monitor progress, update statuses, and ensure efficient resolution of civic issues.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Impact Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <p>Issues Reported</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">85%</div>
              <p>Resolution Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p>AI Monitoring</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <p>Cities Served</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;