import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🏏 IPL Tipping 2026
          </h1>
          <p className="text-xl text-gray-600">
            Predict match winners and compete with friends!
          </p>
        </header>

        {/* Navigation Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Link href="/matches" className="group">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-500">
              <div className="text-4xl mb-3">🎯</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Make Tips</h2>
              <p className="text-gray-600">Predict upcoming match winners</p>
            </div>
          </Link>

          <Link href="/my-tips" className="group">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-green-500">
              <div className="text-4xl mb-3">📊</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">My Tips</h2>
              <p className="text-gray-600">View your predictions and scores</p>
            </div>
          </Link>

          <Link href="/leaderboard" className="group">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-yellow-500">
              <div className="text-4xl mb-3">🏆</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Leaderboard</h2>
              <p className="text-gray-600">See who's leading the competition</p>
            </div>
          </Link>

          <Link href="/results" className="group">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-purple-500">
              <div className="text-4xl mb-3">✅</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Results</h2>
              <p className="text-gray-600">View completed match results</p>
            </div>
          </Link>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">View Matches</h3>
              <p className="text-gray-600">Browse upcoming IPL matches</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Make Predictions</h3>
              <p className="text-gray-600">Pick which team will win each match</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Earn Points</h3>
              <p className="text-gray-600">Get 1 point for each correct prediction</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl mb-2">10</div>
            <div className="text-lg font-semibold">IPL Teams</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl mb-2">74</div>
            <div className="text-lg font-semibold">Total Matches</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl mb-2">🏆</div>
            <div className="text-lg font-semibold">Compete & Win</div>
          </div>
        </div>
      </div>
    </div>
  );
}
