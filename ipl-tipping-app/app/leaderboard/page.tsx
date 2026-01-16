'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface LeaderboardEntry {
  userId: string;
  userName: string;
  totalPoints: number;
  totalTips: number;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  async function fetchLeaderboard() {
    try {
      const response = await fetch('/api/leaderboard');
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-2xl">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800 mb-2 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
            <span>🏆</span>
            Leaderboard
          </h1>
          <p className="text-gray-600 mt-2">See who's leading the competition</p>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {leaderboard.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-xl text-gray-600">No participants yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Player</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Points</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Tips Made</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {leaderboard.map((entry, index) => {
                    const accuracy = entry.totalTips > 0
                      ? ((entry.totalPoints / entry.totalTips) * 100).toFixed(1)
                      : '0.0';

                    return (
                      <tr
                        key={entry.userId}
                        className={`hover:bg-gray-50 ${
                          index < 3 ? 'bg-yellow-50/50' : ''
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {index === 0 && <span className="text-2xl">🥇</span>}
                            {index === 1 && <span className="text-2xl">🥈</span>}
                            {index === 2 && <span className="text-2xl">🥉</span>}
                            <span className="text-lg font-semibold">{index + 1}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-lg font-medium text-gray-900">
                            {entry.userName}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {entry.totalPoints}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="text-lg text-gray-700">
                            {entry.totalTips}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="text-lg font-medium text-green-600">
                            {accuracy}%
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        {leaderboard.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-sm text-gray-600 mb-1">Top Score</div>
              <div className="text-3xl font-bold text-blue-600">
                {leaderboard[0]?.totalPoints || 0}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                by {leaderboard[0]?.userName}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-sm text-gray-600 mb-1">Total Participants</div>
              <div className="text-3xl font-bold text-green-600">
                {leaderboard.length}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-sm text-gray-600 mb-1">Average Score</div>
              <div className="text-3xl font-bold text-purple-600">
                {(
                  leaderboard.reduce((sum, e) => sum + e.totalPoints, 0) /
                  leaderboard.length
                ).toFixed(1)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
