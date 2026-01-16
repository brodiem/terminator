'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Match, Team } from '@/lib/db';

interface MatchWithTeams extends Match {
  homeTeam: Team;
  awayTeam: Team;
  userTip?: string;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchWithTeams[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState<string | null>(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  async function fetchMatches() {
    try {
      const response = await fetch('/api/matches');
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  }

  async function submitTip(matchId: string, prediction: 'home' | 'away') {
    setSubmitting(matchId);
    try {
      const response = await fetch('/api/tips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matchId,
          prediction,
          userId: 'demo-user', // In a real app, this would come from auth
        }),
      });

      if (response.ok) {
        // Refresh matches to show updated tip
        await fetchMatches();
      }
    } catch (error) {
      console.error('Failed to submit tip:', error);
    } finally {
      setSubmitting(null);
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
        <div className="text-2xl">Loading matches...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/" className="text-blue-600 hover:text-blue-800 mb-2 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900">Upcoming Matches</h1>
            <p className="text-gray-600 mt-2">Make your predictions before match start time</p>
          </div>
        </div>

        {/* Matches List */}
        <div className="space-y-6">
          {matches.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <p className="text-xl text-gray-600">No upcoming matches at the moment.</p>
            </div>
          ) : (
            matches.map((match) => {
              const isPast = new Date(match.matchDate) < new Date();
              const hasTipped = match.userTip !== undefined;

              return (
                <div
                  key={match.id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  {/* Match Date and Venue */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-sm text-gray-500">{formatDate(match.matchDate)}</div>
                      <div className="text-sm text-gray-500">{match.venue}</div>
                    </div>
                    <div className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
                      {match.status.toUpperCase()}
                    </div>
                  </div>

                  {/* Teams */}
                  <div className="grid md:grid-cols-3 gap-6 items-center mb-6">
                    {/* Home Team */}
                    <div className="flex flex-col items-center text-center">
                      <div className="text-5xl mb-2">{match.homeTeam.logo}</div>
                      <h3 className="text-xl font-bold">{match.homeTeam.name}</h3>
                      <div className="text-sm text-gray-500">{match.homeTeam.shortName}</div>
                    </div>

                    {/* VS */}
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-400">VS</div>
                    </div>

                    {/* Away Team */}
                    <div className="flex flex-col items-center text-center">
                      <div className="text-5xl mb-2">{match.awayTeam.logo}</div>
                      <h3 className="text-xl font-bold">{match.awayTeam.name}</h3>
                      <div className="text-sm text-gray-500">{match.awayTeam.shortName}</div>
                    </div>
                  </div>

                  {/* Tipping Buttons */}
                  {!isPast ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      <button
                        onClick={() => submitTip(match.id, 'home')}
                        disabled={submitting === match.id}
                        className={`py-3 px-6 rounded-lg font-semibold transition-all ${
                          match.userTip === 'home'
                            ? 'bg-green-600 text-white border-2 border-green-700'
                            : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border-2 border-transparent'
                        } ${submitting === match.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {match.userTip === 'home' && '✓ '}
                        Tip {match.homeTeam.shortName}
                      </button>
                      <button
                        onClick={() => submitTip(match.id, 'away')}
                        disabled={submitting === match.id}
                        className={`py-3 px-6 rounded-lg font-semibold transition-all ${
                          match.userTip === 'away'
                            ? 'bg-green-600 text-white border-2 border-green-700'
                            : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border-2 border-transparent'
                        } ${submitting === match.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {match.userTip === 'away' && '✓ '}
                        Tip {match.awayTeam.shortName}
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-3 text-gray-500">
                      {hasTipped ? (
                        <span>Your tip: <strong>{match.userTip === 'home' ? match.homeTeam.shortName : match.awayTeam.shortName}</strong></span>
                      ) : (
                        <span>Tipping closed</span>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
