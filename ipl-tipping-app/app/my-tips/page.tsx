'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Match, Team } from '@/lib/db';

interface TipWithMatch {
  id: string;
  userId: string;
  matchId: string;
  prediction: 'home' | 'away';
  points: number;
  createdAt: string;
  updatedAt: string;
  match: Match & {
    homeTeam: Team;
    awayTeam: Team;
  };
}

export default function MyTipsPage() {
  const [tips, setTips] = useState<TipWithMatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTips();
  }, []);

  async function fetchTips() {
    try {
      const response = await fetch('/api/tips?userId=demo-user');
      const data = await response.json();
      setTips(data);
    } catch (error) {
      console.error('Failed to fetch tips:', error);
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-2xl">Loading your tips...</div>
      </div>
    );
  }

  const totalPoints = tips.reduce((sum, tip) => sum + tip.points, 0);
  const completedMatches = tips.filter(tip => tip.match.status === 'completed').length;
  const correctTips = tips.filter(tip => tip.points > 0).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mb-2 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
            <span>📊</span>
            My Tips
          </h1>
          <p className="text-gray-600 mt-2">Track your predictions and performance</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Total Points</div>
            <div className="text-3xl font-bold text-blue-600">{totalPoints}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Tips Made</div>
            <div className="text-3xl font-bold text-green-600">{tips.length}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Correct Tips</div>
            <div className="text-3xl font-bold text-purple-600">{correctTips}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Accuracy</div>
            <div className="text-3xl font-bold text-orange-600">
              {completedMatches > 0 ? ((correctTips / completedMatches) * 100).toFixed(1) : '0.0'}%
            </div>
          </div>
        </div>

        {/* Tips List */}
        {tips.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-xl text-gray-600 mb-4">You haven't made any tips yet.</p>
            <Link
              href="/matches"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Make Your First Tip
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {tips.map((tip) => {
              const { match } = tip;
              const isCompleted = match.status === 'completed';
              const predictedTeam = tip.prediction === 'home' ? match.homeTeam : match.awayTeam;
              const isCorrect = tip.points > 0;

              return (
                <div
                  key={tip.id}
                  className={`bg-white rounded-xl shadow-lg p-6 ${
                    isCompleted && isCorrect ? 'border-2 border-green-400' : ''
                  } ${isCompleted && !isCorrect ? 'border-2 border-red-300' : ''}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Match Info */}
                    <div className="flex-1">
                      <div className="text-sm text-gray-500 mb-2">
                        {formatDate(match.matchDate)} • {match.venue}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{match.homeTeam.logo}</span>
                          <span className="font-semibold">{match.homeTeam.shortName}</span>
                        </div>
                        <span className="text-gray-400">vs</span>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{match.awayTeam.logo}</span>
                          <span className="font-semibold">{match.awayTeam.shortName}</span>
                        </div>
                      </div>
                    </div>

                    {/* Tip Info */}
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-1">Your Tip</div>
                        <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-lg">
                          <span className="text-xl">{predictedTeam.logo}</span>
                          <span className="font-bold text-blue-900">{predictedTeam.shortName}</span>
                        </div>
                      </div>

                      {isCompleted && (
                        <div className="text-center">
                          <div className="text-sm text-gray-600 mb-1">Result</div>
                          <div
                            className={`px-4 py-2 rounded-lg font-bold text-lg ${
                              isCorrect
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {isCorrect ? '✓ Correct' : '✗ Wrong'}
                          </div>
                        </div>
                      )}

                      {!isCompleted && (
                        <div className="text-center">
                          <div className="text-sm text-gray-600 mb-1">Status</div>
                          <div className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">
                            {match.status === 'live' ? '🔴 Live' : '⏰ Pending'}
                          </div>
                        </div>
                      )}

                      <div className="text-center min-w-[80px]">
                        <div className="text-sm text-gray-600 mb-1">Points</div>
                        <div className="text-2xl font-bold text-blue-600">
                          {tip.points}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
