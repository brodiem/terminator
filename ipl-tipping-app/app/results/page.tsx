'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Match, Team } from '@/lib/db';

interface MatchWithTeams extends Match {
  homeTeam: Team;
  awayTeam: Team;
}

export default function ResultsPage() {
  const [matches, setMatches] = useState<MatchWithTeams[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  async function fetchMatches() {
    try {
      const response = await fetch('/api/matches');
      const data = await response.json();
      // Only show completed matches or matches that have started
      const completedOrLive = data.filter(
        (m: MatchWithTeams) => m.status === 'completed' || m.status === 'live'
      );
      setMatches(completedOrLive);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateResult(matchId: string, result: 'home' | 'away') {
    setUpdating(matchId);
    try {
      const response = await fetch('/api/admin/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchId, result }),
      });

      if (response.ok) {
        await fetchMatches();
      }
    } catch (error) {
      console.error('Failed to update result:', error);
    } finally {
      setUpdating(null);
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
        <div className="text-2xl">Loading results...</div>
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
            <span>✅</span>
            Match Results
          </h1>
          <p className="text-gray-600 mt-2">View completed match results and update live matches</p>
        </div>

        {/* Matches List */}
        {matches.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-xl text-gray-600">No completed matches yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {matches.map((match) => {
              const isCompleted = match.status === 'completed';
              const winner = match.result === 'home' ? match.homeTeam : match.result === 'away' ? match.awayTeam : null;

              return (
                <div
                  key={match.id}
                  className={`bg-white rounded-xl shadow-lg p-6 ${
                    isCompleted ? 'border-2 border-green-400' : ''
                  }`}
                >
                  {/* Match Date and Venue */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-sm text-gray-500">{formatDate(match.matchDate)}</div>
                      <div className="text-sm text-gray-500">{match.venue}</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      isCompleted
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {isCompleted ? 'COMPLETED' : 'LIVE'}
                    </div>
                  </div>

                  {/* Teams */}
                  <div className="grid md:grid-cols-3 gap-6 items-center mb-6">
                    {/* Home Team */}
                    <div className={`flex flex-col items-center text-center p-4 rounded-lg ${
                      match.result === 'home' ? 'bg-green-100 border-2 border-green-400' : 'bg-gray-50'
                    }`}>
                      <div className="text-5xl mb-2">{match.homeTeam.logo}</div>
                      <h3 className="text-xl font-bold">{match.homeTeam.name}</h3>
                      <div className="text-sm text-gray-500">{match.homeTeam.shortName}</div>
                      {match.result === 'home' && (
                        <div className="mt-2 text-green-700 font-bold">WINNER 🏆</div>
                      )}
                    </div>

                    {/* VS */}
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-400">VS</div>
                    </div>

                    {/* Away Team */}
                    <div className={`flex flex-col items-center text-center p-4 rounded-lg ${
                      match.result === 'away' ? 'bg-green-100 border-2 border-green-400' : 'bg-gray-50'
                    }`}>
                      <div className="text-5xl mb-2">{match.awayTeam.logo}</div>
                      <h3 className="text-xl font-bold">{match.awayTeam.name}</h3>
                      <div className="text-sm text-gray-500">{match.awayTeam.shortName}</div>
                      {match.result === 'away' && (
                        <div className="mt-2 text-green-700 font-bold">WINNER 🏆</div>
                      )}
                    </div>
                  </div>

                  {/* Admin Controls (for updating results) */}
                  {!isCompleted && (
                    <div className="border-t pt-4">
                      <div className="text-sm text-gray-600 mb-3 text-center">
                        Admin: Set Match Result
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <button
                          onClick={() => updateResult(match.id, 'home')}
                          disabled={updating === match.id}
                          className="py-2 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                          {match.homeTeam.shortName} Won
                        </button>
                        <button
                          onClick={() => updateResult(match.id, 'away')}
                          disabled={updating === match.id}
                          className="py-2 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                          {match.awayTeam.shortName} Won
                        </button>
                      </div>
                    </div>
                  )}

                  {isCompleted && winner && (
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <div className="text-lg font-semibold text-green-800">
                        🎉 {winner.name} won the match!
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
