import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const matches = db.matches.getAll();
    const teams = db.teams.getAll();
    const demoUser = db.users.getByEmail('demo@iplpredictions.com');

    if (!demoUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userTips = db.tips.getByUserId(demoUser.id);

    // Enrich matches with team data and user tips
    const enrichedMatches = matches.map(match => {
      const homeTeam = teams.find(t => t.id === match.homeTeamId);
      const awayTeam = teams.find(t => t.id === match.awayTeamId);
      const userTip = userTips.find(tip => tip.matchId === match.id);

      return {
        ...match,
        homeTeam,
        awayTeam,
        userTip: userTip?.prediction,
      };
    });

    // Sort by match date
    enrichedMatches.sort((a, b) =>
      new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
    );

    return NextResponse.json(enrichedMatches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 });
  }
}
